// Clash Party / Clash Verge Rev: paste the entire file into a JavaScript override.
// Nodes stay in your local subscription. Region filters only inspect node names.
function main(config) {
  var base = "https://raw.githubusercontent.com/JIAQI23333/proxy-routing-rules/main/rules/";
  var regions = {
    hk: { auto: "香港自动测速", filter: "(香港|🇭🇰|hong[ _-]?kong|(^|[^a-z])hk([^a-z]|$))" },
    tw: { auto: "台湾自动测速", filter: "(台湾|台灣|臺灣|台北|臺北|🇹🇼|taiwan|taipei|(^|[^a-z])tw([^a-z]|$))" },
    us: { auto: "美国自动测速", filter: "(美国|美國|🇺🇸|united[ _-]?states|(^|[^a-z])(us|usa)([^a-z]|$))" }
  };
  // GitHub must precede service keywords.
  var routes = [
    { id: "github", group: "GitHub", legacy: "香港-GitHub", regions: ["hk", "tw", "us"] },
    { id: "instagram-x", group: "影音社交", legacy: "香港-影音社交", regions: ["hk", "tw", "us"] },
    { id: "google", group: "Google", legacy: "台湾-Google", regions: ["tw", "us"] },
    { id: "tiktok", group: "TikTok", legacy: "台湾-TikTok", regions: ["tw"] },
    { id: "gpt", group: "GPT", legacy: "美国-GPT", regions: ["tw", "us"] }
  ];

  // Direct services are rules only, not additional selectable proxy groups.
  var allRoutes = [{ id: "booth", group: "DIRECT" }].concat(routes);

  // The first region is the default. Other eligible nodes stay directly selectable.
  var serviceGroups = routes.map(function (route) {
    var candidates = route.regions.map(function (region) { return regions[region]; });
    return {
      name: route.group,
      type: "select",
      proxies: candidates.map(function (region) { return region.auto; }),
      "default-selected": candidates[0].auto,
      "include-all": true,
      filter: "(?i)" + candidates.map(function (region) { return region.filter; }).join("|")
    };
  });
  var autoGroups = Object.keys(regions).map(function (key) {
    var region = regions[key];
    return {
      name: region.auto,
      type: "url-test",
      hidden: true,
      "include-all": true,
      filter: "(?i)" + region.filter,
      url: "https://www.gstatic.com/generate_204",
      interval: 300,
      tolerance: 50,
      "expected-status": 204,
      "empty-fallback": "REJECT"
    };
  });
  var newGroups = serviceGroups.concat(autoGroups);
  var groupNames = new Set(newGroups.map(function (group) { return group.name; }));
  var legacyNames = new Set(routes.map(function (route) { return route.legacy; }).concat([
    "香港手动", "香港自动", "台湾手动", "美国手动", "美国自动", "GPT-美国自动",
    "GPT-美国手动", "Instagram-香港手动", "X-香港手动", "TikTok-台湾手动", "Facebook-香港手动"
  ]));
  var renamedProviders = {
    "prr-instagram-x-facebook": "prr-instagram-x",
    "prr-instagram-x-youtube-facebook": "prr-instagram-x"
  };
  var retiredProviders = ["prr-instagram", "prr-x", "prr-facebook", "prr-instagram-x-youtube-facebook-gemini"]
    .concat(Object.keys(renamedProviders));
  var providerNames = new Set(allRoutes.map(function (route) { return "prr-" + route.id; }).concat(retiredProviders));
  var originalProviders = config["rule-providers"] || {};
  var originalGroups = config["proxy-groups"] || [];
  var installedRules = new Set();
  var installedLegacyGroups = new Set();
  var rules = (config.rules || []).filter(function (rule) {
    var parts = rule.split(",");
    var providerName = (parts[1] || "").trim();
    if (parts[0].trim() !== "RULE-SET" || !providerNames.has(providerName)) {
      return true;
    }
    var provider = originalProviders[providerName];
    if (provider && provider.url === base + providerName.slice("prr-".length) + ".list") {
      var target = (parts[2] || "").trim();
      installedRules.add((renamedProviders[providerName] || providerName) + "," + target);
      if (legacyNames.has(target)) {
        installedLegacyGroups.add(target);
        installedLegacyGroups.add(target + "-自动测速");
      }
    }
    return false;
  });

  // An existing group with a project name is ours only on reapplication.
  var reapplying = routes.every(function (route) {
    return installedRules.has("prr-" + route.id + "," + route.group);
  });
  var proxyProviders = config["proxy-providers"] || {};
  var nodes = config.proxies || [];
  Object.keys(proxyProviders).forEach(function (name) {
    var provider = proxyProviders[name];
    if (provider.type === "inline") {
      nodes = nodes.concat(provider.payload || []);
    }
  });
  var nodeNames = new Set(nodes.map(function (node) { return node.name; }));
  var conflicts = newGroups.filter(function (generated) {
    if (nodeNames.has(generated.name)) {
      return true;
    }
    return originalGroups.some(function (group) {
      if (group.name !== generated.name) {
        return false;
      }
      var keys = Object.keys(generated);
      return !reapplying || Object.keys(group).length !== keys.length || keys.some(function (key) {
        return JSON.stringify(group[key]) !== JSON.stringify(generated[key]);
      });
    });
  });
  if (conflicts.length) {
    console.error("个人分流规则遇到同名策略组或节点 " +
      conflicts.map(function (group) { return group.name; }).join("、") + "，已保留原订阅配置。");
    return config;
  }

  var groups = originalGroups.filter(function (group) {
    return !groupNames.has(group.name) && !installedLegacyGroups.has(group.name);
  });
  var providers = Object.assign({}, originalProviders);
  retiredProviders.forEach(function (name) { delete providers[name]; });
  var newRules = allRoutes.map(function (route) {
    var provider = "prr-" + route.id;
    providers[provider] = {
      type: "http",
      behavior: "classical",
      format: "text",
      url: base + route.id + ".list",
      path: "./ruleset/proxy-routing-rules/" + route.id + ".list",
      interval: 86400
    };
    return "RULE-SET," + provider + "," + route.group;
  });

  // Replace only this project's entries, so applying the script twice is safe.
  config["rule-providers"] = providers;
  config["proxy-groups"] = newGroups.concat(groups);
  config.rules = newRules.concat(rules);
  return config;
}
