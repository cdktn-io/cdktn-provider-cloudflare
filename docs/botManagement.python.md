# `botManagement` Submodule <a name="`botManagement` Submodule" id="@cdktn/provider-cloudflare.botManagement"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### BotManagement <a name="BotManagement" id="@cdktn/provider-cloudflare.botManagement.BotManagement"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management | cloudflare_bot_management}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer"></a>

```python
from cdktn_provider_cloudflare import bot_management

botManagement.BotManagement(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  zone_id: str,
  ai_agents: BotManagementAiAgents = None,
  ai_bots_migration_opt_out: bool | IResolvable = None,
  ai_bots_protection: str = None,
  aisearch: str = None,
  ai_training: str = None,
  ai_user: str = None,
  auto_update_model: bool | IResolvable = None,
  bm_cookie_enabled: bool | IResolvable = None,
  bot_preference_sync_enabled: bool | IResolvable = None,
  cf_robots_variant: str = None,
  content_bots_protection: str = None,
  crawler_protection: str = None,
  enable_js: bool | IResolvable = None,
  fight_mode: bool | IResolvable = None,
  is_robots_txt_managed: bool | IResolvable = None,
  jsd_api_results_enabled: bool | IResolvable = None,
  optimize_wordpress: bool | IResolvable = None,
  sbfm_definitely_automated: str = None,
  sbfm_likely_automated: str = None,
  sbfm_static_resource_protection: bool | IResolvable = None,
  sbfm_verified_bots: str = None,
  suppress_session_score: bool | IResolvable = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.zoneId">zone_id</a></code> | <code>str</code> | Identifier. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.aiAgents">ai_agents</a></code> | <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgents">BotManagementAiAgents</a></code> | Configure blocking behavior for supported personal AI agents. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.aiBotsMigrationOptOut">ai_bots_migration_opt_out</a></code> | <code>bool \| cdktn.IResolvable</code> | Temporary migration flag tracking zones opted out of AI bots managed-rule updates. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.aiBotsProtection">ai_bots_protection</a></code> | <code>str</code> | Enable rule to block AI Scrapers and Crawlers. Available values: "block", "disabled", "only_on_ad_pages". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.aisearch">aisearch</a></code> | <code>str</code> | Configure robots.txt policy for AI search bots. Available values: "disabled", "block", "only_on_ad_pages". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.aiTraining">ai_training</a></code> | <code>str</code> | Configure robots.txt policy for AI model training bots. Available values: "disabled", "disallow", "block", "only_on_ad_pages". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.aiUser">ai_user</a></code> | <code>str</code> | Configure robots.txt policy for AI assistant and agent bots. Available values: "disabled", "block", "only_on_ad_pages". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.autoUpdateModel">auto_update_model</a></code> | <code>bool \| cdktn.IResolvable</code> | Automatically update to the newest bot detection models created by Cloudflare as they are released. [Learn more.](https://developers.cloudflare.com/bots/reference/machine-learning-models#model-versions-and-release-notes). |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.bmCookieEnabled">bm_cookie_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Indicates that the bot management cookie can be placed on end user devices accessing the site. Defaults to true. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.botPreferenceSyncEnabled">bot_preference_sync_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Enable Bot Preference Sync for this zone. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.cfRobotsVariant">cf_robots_variant</a></code> | <code>str</code> | Specifies the Robots Access Control License variant to use. Available values: "off", "policy_only". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.contentBotsProtection">content_bots_protection</a></code> | <code>str</code> | Enable rule to block content bots. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.crawlerProtection">crawler_protection</a></code> | <code>str</code> | Enable rule to punish AI Scrapers and Crawlers via a link maze. Available values: "enabled", "disabled". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.enableJs">enable_js</a></code> | <code>bool \| cdktn.IResolvable</code> | Use lightweight, invisible JavaScript detections to improve Bot Management. [Learn more about JavaScript Detections](https://developers.cloudflare.com/bots/reference/javascript-detections/). |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.fightMode">fight_mode</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether to enable Bot Fight Mode. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.isRobotsTxtManaged">is_robots_txt_managed</a></code> | <code>bool \| cdktn.IResolvable</code> | Enable cloudflare managed robots.txt. If an existing robots.txt is detected, then managed robots.txt will be prepended to the existing robots.txt. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.jsdApiResultsEnabled">jsd_api_results_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether to use JavaScript Detection results submitted through the API for this zone. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.optimizeWordpress">optimize_wordpress</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether to optimize Super Bot Fight Mode protections for Wordpress. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.sbfmDefinitelyAutomated">sbfm_definitely_automated</a></code> | <code>str</code> | Super Bot Fight Mode (SBFM) action to take on definitely automated requests. Available values: "allow", "block", "managed_challenge". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.sbfmLikelyAutomated">sbfm_likely_automated</a></code> | <code>str</code> | Super Bot Fight Mode (SBFM) action to take on likely automated requests. Available values: "allow", "block", "managed_challenge". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.sbfmStaticResourceProtection">sbfm_static_resource_protection</a></code> | <code>bool \| cdktn.IResolvable</code> | Super Bot Fight Mode (SBFM) to enable static resource protection. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.sbfmVerifiedBots">sbfm_verified_bots</a></code> | <code>str</code> | Super Bot Fight Mode (SBFM) action to take on verified bots requests. Available values: "allow", "block". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.suppressSessionScore">suppress_session_score</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether to disable tracking the highest bot score for a session in the Bot Management cookie. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `zone_id`<sup>Required</sup> <a name="zone_id" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.zoneId"></a>

- *Type:* str

Identifier.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#zone_id | BotManagement#zone_id}

---

##### `ai_agents`<sup>Optional</sup> <a name="ai_agents" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.aiAgents"></a>

- *Type:* <a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgents">BotManagementAiAgents</a>

Configure blocking behavior for supported personal AI agents.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#ai_agents | BotManagement#ai_agents}

---

##### `ai_bots_migration_opt_out`<sup>Optional</sup> <a name="ai_bots_migration_opt_out" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.aiBotsMigrationOptOut"></a>

- *Type:* bool | cdktn.IResolvable

Temporary migration flag tracking zones opted out of AI bots managed-rule updates.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#ai_bots_migration_opt_out | BotManagement#ai_bots_migration_opt_out}

---

##### `ai_bots_protection`<sup>Optional</sup> <a name="ai_bots_protection" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.aiBotsProtection"></a>

- *Type:* str

Enable rule to block AI Scrapers and Crawlers. Available values: "block", "disabled", "only_on_ad_pages".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#ai_bots_protection | BotManagement#ai_bots_protection}

---

##### `aisearch`<sup>Optional</sup> <a name="aisearch" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.aisearch"></a>

- *Type:* str

Configure robots.txt policy for AI search bots. Available values: "disabled", "block", "only_on_ad_pages".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#aisearch | BotManagement#aisearch}

---

##### `ai_training`<sup>Optional</sup> <a name="ai_training" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.aiTraining"></a>

- *Type:* str

Configure robots.txt policy for AI model training bots. Available values: "disabled", "disallow", "block", "only_on_ad_pages".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#ai_training | BotManagement#ai_training}

---

##### `ai_user`<sup>Optional</sup> <a name="ai_user" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.aiUser"></a>

- *Type:* str

Configure robots.txt policy for AI assistant and agent bots. Available values: "disabled", "block", "only_on_ad_pages".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#ai_user | BotManagement#ai_user}

---

##### `auto_update_model`<sup>Optional</sup> <a name="auto_update_model" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.autoUpdateModel"></a>

- *Type:* bool | cdktn.IResolvable

Automatically update to the newest bot detection models created by Cloudflare as they are released. [Learn more.](https://developers.cloudflare.com/bots/reference/machine-learning-models#model-versions-and-release-notes).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#auto_update_model | BotManagement#auto_update_model}

---

##### `bm_cookie_enabled`<sup>Optional</sup> <a name="bm_cookie_enabled" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.bmCookieEnabled"></a>

- *Type:* bool | cdktn.IResolvable

Indicates that the bot management cookie can be placed on end user devices accessing the site. Defaults to true.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#bm_cookie_enabled | BotManagement#bm_cookie_enabled}

---

##### `bot_preference_sync_enabled`<sup>Optional</sup> <a name="bot_preference_sync_enabled" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.botPreferenceSyncEnabled"></a>

- *Type:* bool | cdktn.IResolvable

Enable Bot Preference Sync for this zone.

When enabled, Cloudflare can serve robots.txt content derived from the zone's AI Search, AI User, and AI Training preferences.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#bot_preference_sync_enabled | BotManagement#bot_preference_sync_enabled}

---

##### `cf_robots_variant`<sup>Optional</sup> <a name="cf_robots_variant" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.cfRobotsVariant"></a>

- *Type:* str

Specifies the Robots Access Control License variant to use. Available values: "off", "policy_only".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#cf_robots_variant | BotManagement#cf_robots_variant}

---

##### `content_bots_protection`<sup>Optional</sup> <a name="content_bots_protection" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.contentBotsProtection"></a>

- *Type:* str

Enable rule to block content bots.

When enabled, blocks automated traffic with low bot scores, excluding safe verified bot categories. Exceptions should be managed via skip rules.
Available values: "block", "disabled".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#content_bots_protection | BotManagement#content_bots_protection}

---

##### `crawler_protection`<sup>Optional</sup> <a name="crawler_protection" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.crawlerProtection"></a>

- *Type:* str

Enable rule to punish AI Scrapers and Crawlers via a link maze. Available values: "enabled", "disabled".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#crawler_protection | BotManagement#crawler_protection}

---

##### `enable_js`<sup>Optional</sup> <a name="enable_js" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.enableJs"></a>

- *Type:* bool | cdktn.IResolvable

Use lightweight, invisible JavaScript detections to improve Bot Management. [Learn more about JavaScript Detections](https://developers.cloudflare.com/bots/reference/javascript-detections/).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#enable_js | BotManagement#enable_js}

---

##### `fight_mode`<sup>Optional</sup> <a name="fight_mode" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.fightMode"></a>

- *Type:* bool | cdktn.IResolvable

Whether to enable Bot Fight Mode.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#fight_mode | BotManagement#fight_mode}

---

##### `is_robots_txt_managed`<sup>Optional</sup> <a name="is_robots_txt_managed" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.isRobotsTxtManaged"></a>

- *Type:* bool | cdktn.IResolvable

Enable cloudflare managed robots.txt. If an existing robots.txt is detected, then managed robots.txt will be prepended to the existing robots.txt.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#is_robots_txt_managed | BotManagement#is_robots_txt_managed}

---

##### `jsd_api_results_enabled`<sup>Optional</sup> <a name="jsd_api_results_enabled" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.jsdApiResultsEnabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether to use JavaScript Detection results submitted through the API for this zone.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#jsd_api_results_enabled | BotManagement#jsd_api_results_enabled}

---

##### `optimize_wordpress`<sup>Optional</sup> <a name="optimize_wordpress" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.optimizeWordpress"></a>

- *Type:* bool | cdktn.IResolvable

Whether to optimize Super Bot Fight Mode protections for Wordpress.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#optimize_wordpress | BotManagement#optimize_wordpress}

---

##### `sbfm_definitely_automated`<sup>Optional</sup> <a name="sbfm_definitely_automated" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.sbfmDefinitelyAutomated"></a>

- *Type:* str

Super Bot Fight Mode (SBFM) action to take on definitely automated requests. Available values: "allow", "block", "managed_challenge".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#sbfm_definitely_automated | BotManagement#sbfm_definitely_automated}

---

##### `sbfm_likely_automated`<sup>Optional</sup> <a name="sbfm_likely_automated" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.sbfmLikelyAutomated"></a>

- *Type:* str

Super Bot Fight Mode (SBFM) action to take on likely automated requests. Available values: "allow", "block", "managed_challenge".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#sbfm_likely_automated | BotManagement#sbfm_likely_automated}

---

##### `sbfm_static_resource_protection`<sup>Optional</sup> <a name="sbfm_static_resource_protection" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.sbfmStaticResourceProtection"></a>

- *Type:* bool | cdktn.IResolvable

Super Bot Fight Mode (SBFM) to enable static resource protection.

Enable if static resources on your application need bot protection.
Note: Static resource protection can also result in legitimate traffic being blocked.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#sbfm_static_resource_protection | BotManagement#sbfm_static_resource_protection}

---

##### `sbfm_verified_bots`<sup>Optional</sup> <a name="sbfm_verified_bots" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.sbfmVerifiedBots"></a>

- *Type:* str

Super Bot Fight Mode (SBFM) action to take on verified bots requests. Available values: "allow", "block".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#sbfm_verified_bots | BotManagement#sbfm_verified_bots}

---

##### `suppress_session_score`<sup>Optional</sup> <a name="suppress_session_score" id="@cdktn/provider-cloudflare.botManagement.BotManagement.Initializer.parameter.suppressSessionScore"></a>

- *Type:* bool | cdktn.IResolvable

Whether to disable tracking the highest bot score for a session in the Bot Management cookie.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#suppress_session_score | BotManagement#suppress_session_score}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.putAiAgents">put_ai_agents</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetAiAgents">reset_ai_agents</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetAiBotsMigrationOptOut">reset_ai_bots_migration_opt_out</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetAiBotsProtection">reset_ai_bots_protection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetAisearch">reset_aisearch</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetAiTraining">reset_ai_training</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetAiUser">reset_ai_user</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetAutoUpdateModel">reset_auto_update_model</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetBmCookieEnabled">reset_bm_cookie_enabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetBotPreferenceSyncEnabled">reset_bot_preference_sync_enabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetCfRobotsVariant">reset_cf_robots_variant</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetContentBotsProtection">reset_content_bots_protection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetCrawlerProtection">reset_crawler_protection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetEnableJs">reset_enable_js</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetFightMode">reset_fight_mode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetIsRobotsTxtManaged">reset_is_robots_txt_managed</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetJsdApiResultsEnabled">reset_jsd_api_results_enabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetOptimizeWordpress">reset_optimize_wordpress</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetSbfmDefinitelyAutomated">reset_sbfm_definitely_automated</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetSbfmLikelyAutomated">reset_sbfm_likely_automated</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetSbfmStaticResourceProtection">reset_sbfm_static_resource_protection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetSbfmVerifiedBots">reset_sbfm_verified_bots</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.resetSuppressSessionScore">reset_suppress_session_score</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-cloudflare.botManagement.BotManagement.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-cloudflare.botManagement.BotManagement.with"></a>

```python
def with(
  mixins: *IMixin
) -> IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cloudflare.botManagement.BotManagement.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-cloudflare.botManagement.BotManagement.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cloudflare.botManagement.BotManagement.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cloudflare.botManagement.BotManagement.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-cloudflare.botManagement.BotManagement.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-cloudflare.botManagement.BotManagement.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-cloudflare.botManagement.BotManagement.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-cloudflare.botManagement.BotManagement.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-cloudflare.botManagement.BotManagement.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-cloudflare.botManagement.BotManagement.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cloudflare.botManagement.BotManagement.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-cloudflare.botManagement.BotManagement.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-cloudflare.botManagement.BotManagement.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagement.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagement.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagement.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagement.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagement.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagement.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagement.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagement.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagement.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagement.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagement.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagement.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagement.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagement.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagement.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagement.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagement.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagement.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-cloudflare.botManagement.BotManagement.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-cloudflare.botManagement.BotManagement.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.botManagement.BotManagement.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.botManagement.BotManagement.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-cloudflare.botManagement.BotManagement.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cloudflare.botManagement.BotManagement.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagement.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagement.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-cloudflare.botManagement.BotManagement.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.botManagement.BotManagement.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-cloudflare.botManagement.BotManagement.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-cloudflare.botManagement.BotManagement.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-cloudflare.botManagement.BotManagement.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-cloudflare.botManagement.BotManagement.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.botManagement.BotManagement.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_ai_agents` <a name="put_ai_agents" id="@cdktn/provider-cloudflare.botManagement.BotManagement.putAiAgents"></a>

```python
def put_ai_agents(
  anthropic_agent: str = None,
  google_agent: str = None,
  instinct: str = None,
  muse: str = None,
  openai_agent: str = None
) -> None
```

###### `anthropic_agent`<sup>Optional</sup> <a name="anthropic_agent" id="@cdktn/provider-cloudflare.botManagement.BotManagement.putAiAgents.parameter.anthropicAgent"></a>

- *Type:* str

Action to apply to one supported personal AI agent. Available values: "disabled", "block", "only_on_ad_pages".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#anthropic_agent | BotManagement#anthropic_agent}

---

###### `google_agent`<sup>Optional</sup> <a name="google_agent" id="@cdktn/provider-cloudflare.botManagement.BotManagement.putAiAgents.parameter.googleAgent"></a>

- *Type:* str

Action to apply to one supported personal AI agent. Available values: "disabled", "block", "only_on_ad_pages".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#google_agent | BotManagement#google_agent}

---

###### `instinct`<sup>Optional</sup> <a name="instinct" id="@cdktn/provider-cloudflare.botManagement.BotManagement.putAiAgents.parameter.instinct"></a>

- *Type:* str

Action to apply to one supported personal AI agent. Available values: "disabled", "block", "only_on_ad_pages".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#instinct | BotManagement#instinct}

---

###### `muse`<sup>Optional</sup> <a name="muse" id="@cdktn/provider-cloudflare.botManagement.BotManagement.putAiAgents.parameter.muse"></a>

- *Type:* str

Action to apply to one supported personal AI agent. Available values: "disabled", "block", "only_on_ad_pages".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#muse | BotManagement#muse}

---

###### `openai_agent`<sup>Optional</sup> <a name="openai_agent" id="@cdktn/provider-cloudflare.botManagement.BotManagement.putAiAgents.parameter.openaiAgent"></a>

- *Type:* str

Action to apply to one supported personal AI agent. Available values: "disabled", "block", "only_on_ad_pages".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#openai_agent | BotManagement#openai_agent}

---

##### `reset_ai_agents` <a name="reset_ai_agents" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetAiAgents"></a>

```python
def reset_ai_agents() -> None
```

##### `reset_ai_bots_migration_opt_out` <a name="reset_ai_bots_migration_opt_out" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetAiBotsMigrationOptOut"></a>

```python
def reset_ai_bots_migration_opt_out() -> None
```

##### `reset_ai_bots_protection` <a name="reset_ai_bots_protection" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetAiBotsProtection"></a>

```python
def reset_ai_bots_protection() -> None
```

##### `reset_aisearch` <a name="reset_aisearch" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetAisearch"></a>

```python
def reset_aisearch() -> None
```

##### `reset_ai_training` <a name="reset_ai_training" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetAiTraining"></a>

```python
def reset_ai_training() -> None
```

##### `reset_ai_user` <a name="reset_ai_user" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetAiUser"></a>

```python
def reset_ai_user() -> None
```

##### `reset_auto_update_model` <a name="reset_auto_update_model" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetAutoUpdateModel"></a>

```python
def reset_auto_update_model() -> None
```

##### `reset_bm_cookie_enabled` <a name="reset_bm_cookie_enabled" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetBmCookieEnabled"></a>

```python
def reset_bm_cookie_enabled() -> None
```

##### `reset_bot_preference_sync_enabled` <a name="reset_bot_preference_sync_enabled" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetBotPreferenceSyncEnabled"></a>

```python
def reset_bot_preference_sync_enabled() -> None
```

##### `reset_cf_robots_variant` <a name="reset_cf_robots_variant" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetCfRobotsVariant"></a>

```python
def reset_cf_robots_variant() -> None
```

##### `reset_content_bots_protection` <a name="reset_content_bots_protection" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetContentBotsProtection"></a>

```python
def reset_content_bots_protection() -> None
```

##### `reset_crawler_protection` <a name="reset_crawler_protection" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetCrawlerProtection"></a>

```python
def reset_crawler_protection() -> None
```

##### `reset_enable_js` <a name="reset_enable_js" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetEnableJs"></a>

```python
def reset_enable_js() -> None
```

##### `reset_fight_mode` <a name="reset_fight_mode" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetFightMode"></a>

```python
def reset_fight_mode() -> None
```

##### `reset_is_robots_txt_managed` <a name="reset_is_robots_txt_managed" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetIsRobotsTxtManaged"></a>

```python
def reset_is_robots_txt_managed() -> None
```

##### `reset_jsd_api_results_enabled` <a name="reset_jsd_api_results_enabled" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetJsdApiResultsEnabled"></a>

```python
def reset_jsd_api_results_enabled() -> None
```

##### `reset_optimize_wordpress` <a name="reset_optimize_wordpress" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetOptimizeWordpress"></a>

```python
def reset_optimize_wordpress() -> None
```

##### `reset_sbfm_definitely_automated` <a name="reset_sbfm_definitely_automated" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetSbfmDefinitelyAutomated"></a>

```python
def reset_sbfm_definitely_automated() -> None
```

##### `reset_sbfm_likely_automated` <a name="reset_sbfm_likely_automated" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetSbfmLikelyAutomated"></a>

```python
def reset_sbfm_likely_automated() -> None
```

##### `reset_sbfm_static_resource_protection` <a name="reset_sbfm_static_resource_protection" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetSbfmStaticResourceProtection"></a>

```python
def reset_sbfm_static_resource_protection() -> None
```

##### `reset_sbfm_verified_bots` <a name="reset_sbfm_verified_bots" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetSbfmVerifiedBots"></a>

```python
def reset_sbfm_verified_bots() -> None
```

##### `reset_suppress_session_score` <a name="reset_suppress_session_score" id="@cdktn/provider-cloudflare.botManagement.BotManagement.resetSuppressSessionScore"></a>

```python
def reset_suppress_session_score() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a BotManagement resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-cloudflare.botManagement.BotManagement.isConstruct"></a>

```python
from cdktn_provider_cloudflare import bot_management

botManagement.BotManagement.is_construct(
  x: typing.Any
)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cloudflare.botManagement.BotManagement.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-cloudflare.botManagement.BotManagement.isTerraformElement"></a>

```python
from cdktn_provider_cloudflare import bot_management

botManagement.BotManagement.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cloudflare.botManagement.BotManagement.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-cloudflare.botManagement.BotManagement.isTerraformResource"></a>

```python
from cdktn_provider_cloudflare import bot_management

botManagement.BotManagement.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cloudflare.botManagement.BotManagement.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-cloudflare.botManagement.BotManagement.generateConfigForImport"></a>

```python
from cdktn_provider_cloudflare import bot_management

botManagement.BotManagement.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a BotManagement resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cloudflare.botManagement.BotManagement.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-cloudflare.botManagement.BotManagement.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the BotManagement to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-cloudflare.botManagement.BotManagement.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing BotManagement that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.botManagement.BotManagement.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the BotManagement to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.aiAgents">ai_agents</a></code> | <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference">BotManagementAiAgentsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.staleZoneConfiguration">stale_zone_configuration</a></code> | <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference">BotManagementStaleZoneConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.usingLatestModel">using_latest_model</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.aiAgentsInput">ai_agents_input</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgents">BotManagementAiAgents</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.aiBotsMigrationOptOutInput">ai_bots_migration_opt_out_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.aiBotsProtectionInput">ai_bots_protection_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.aisearchInput">aisearch_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.aiTrainingInput">ai_training_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.aiUserInput">ai_user_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.autoUpdateModelInput">auto_update_model_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.bmCookieEnabledInput">bm_cookie_enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.botPreferenceSyncEnabledInput">bot_preference_sync_enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.cfRobotsVariantInput">cf_robots_variant_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.contentBotsProtectionInput">content_bots_protection_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.crawlerProtectionInput">crawler_protection_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.enableJsInput">enable_js_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.fightModeInput">fight_mode_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.isRobotsTxtManagedInput">is_robots_txt_managed_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.jsdApiResultsEnabledInput">jsd_api_results_enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.optimizeWordpressInput">optimize_wordpress_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.sbfmDefinitelyAutomatedInput">sbfm_definitely_automated_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.sbfmLikelyAutomatedInput">sbfm_likely_automated_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.sbfmStaticResourceProtectionInput">sbfm_static_resource_protection_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.sbfmVerifiedBotsInput">sbfm_verified_bots_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.suppressSessionScoreInput">suppress_session_score_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.zoneIdInput">zone_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.aiBotsMigrationOptOut">ai_bots_migration_opt_out</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.aiBotsProtection">ai_bots_protection</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.aisearch">aisearch</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.aiTraining">ai_training</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.aiUser">ai_user</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.autoUpdateModel">auto_update_model</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.bmCookieEnabled">bm_cookie_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.botPreferenceSyncEnabled">bot_preference_sync_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.cfRobotsVariant">cf_robots_variant</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.contentBotsProtection">content_bots_protection</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.crawlerProtection">crawler_protection</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.enableJs">enable_js</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.fightMode">fight_mode</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.isRobotsTxtManaged">is_robots_txt_managed</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.jsdApiResultsEnabled">jsd_api_results_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.optimizeWordpress">optimize_wordpress</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.sbfmDefinitelyAutomated">sbfm_definitely_automated</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.sbfmLikelyAutomated">sbfm_likely_automated</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.sbfmStaticResourceProtection">sbfm_static_resource_protection</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.sbfmVerifiedBots">sbfm_verified_bots</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.suppressSessionScore">suppress_session_score</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.zoneId">zone_id</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `ai_agents`<sup>Required</sup> <a name="ai_agents" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.aiAgents"></a>

```python
ai_agents: BotManagementAiAgentsOutputReference
```

- *Type:* <a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference">BotManagementAiAgentsOutputReference</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `stale_zone_configuration`<sup>Required</sup> <a name="stale_zone_configuration" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.staleZoneConfiguration"></a>

```python
stale_zone_configuration: BotManagementStaleZoneConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference">BotManagementStaleZoneConfigurationOutputReference</a>

---

##### `using_latest_model`<sup>Required</sup> <a name="using_latest_model" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.usingLatestModel"></a>

```python
using_latest_model: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `ai_agents_input`<sup>Optional</sup> <a name="ai_agents_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.aiAgentsInput"></a>

```python
ai_agents_input: IResolvable | BotManagementAiAgents
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgents">BotManagementAiAgents</a>

---

##### `ai_bots_migration_opt_out_input`<sup>Optional</sup> <a name="ai_bots_migration_opt_out_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.aiBotsMigrationOptOutInput"></a>

```python
ai_bots_migration_opt_out_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `ai_bots_protection_input`<sup>Optional</sup> <a name="ai_bots_protection_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.aiBotsProtectionInput"></a>

```python
ai_bots_protection_input: str
```

- *Type:* str

---

##### `aisearch_input`<sup>Optional</sup> <a name="aisearch_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.aisearchInput"></a>

```python
aisearch_input: str
```

- *Type:* str

---

##### `ai_training_input`<sup>Optional</sup> <a name="ai_training_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.aiTrainingInput"></a>

```python
ai_training_input: str
```

- *Type:* str

---

##### `ai_user_input`<sup>Optional</sup> <a name="ai_user_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.aiUserInput"></a>

```python
ai_user_input: str
```

- *Type:* str

---

##### `auto_update_model_input`<sup>Optional</sup> <a name="auto_update_model_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.autoUpdateModelInput"></a>

```python
auto_update_model_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `bm_cookie_enabled_input`<sup>Optional</sup> <a name="bm_cookie_enabled_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.bmCookieEnabledInput"></a>

```python
bm_cookie_enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `bot_preference_sync_enabled_input`<sup>Optional</sup> <a name="bot_preference_sync_enabled_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.botPreferenceSyncEnabledInput"></a>

```python
bot_preference_sync_enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `cf_robots_variant_input`<sup>Optional</sup> <a name="cf_robots_variant_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.cfRobotsVariantInput"></a>

```python
cf_robots_variant_input: str
```

- *Type:* str

---

##### `content_bots_protection_input`<sup>Optional</sup> <a name="content_bots_protection_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.contentBotsProtectionInput"></a>

```python
content_bots_protection_input: str
```

- *Type:* str

---

##### `crawler_protection_input`<sup>Optional</sup> <a name="crawler_protection_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.crawlerProtectionInput"></a>

```python
crawler_protection_input: str
```

- *Type:* str

---

##### `enable_js_input`<sup>Optional</sup> <a name="enable_js_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.enableJsInput"></a>

```python
enable_js_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `fight_mode_input`<sup>Optional</sup> <a name="fight_mode_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.fightModeInput"></a>

```python
fight_mode_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `is_robots_txt_managed_input`<sup>Optional</sup> <a name="is_robots_txt_managed_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.isRobotsTxtManagedInput"></a>

```python
is_robots_txt_managed_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `jsd_api_results_enabled_input`<sup>Optional</sup> <a name="jsd_api_results_enabled_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.jsdApiResultsEnabledInput"></a>

```python
jsd_api_results_enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `optimize_wordpress_input`<sup>Optional</sup> <a name="optimize_wordpress_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.optimizeWordpressInput"></a>

```python
optimize_wordpress_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `sbfm_definitely_automated_input`<sup>Optional</sup> <a name="sbfm_definitely_automated_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.sbfmDefinitelyAutomatedInput"></a>

```python
sbfm_definitely_automated_input: str
```

- *Type:* str

---

##### `sbfm_likely_automated_input`<sup>Optional</sup> <a name="sbfm_likely_automated_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.sbfmLikelyAutomatedInput"></a>

```python
sbfm_likely_automated_input: str
```

- *Type:* str

---

##### `sbfm_static_resource_protection_input`<sup>Optional</sup> <a name="sbfm_static_resource_protection_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.sbfmStaticResourceProtectionInput"></a>

```python
sbfm_static_resource_protection_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `sbfm_verified_bots_input`<sup>Optional</sup> <a name="sbfm_verified_bots_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.sbfmVerifiedBotsInput"></a>

```python
sbfm_verified_bots_input: str
```

- *Type:* str

---

##### `suppress_session_score_input`<sup>Optional</sup> <a name="suppress_session_score_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.suppressSessionScoreInput"></a>

```python
suppress_session_score_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `zone_id_input`<sup>Optional</sup> <a name="zone_id_input" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.zoneIdInput"></a>

```python
zone_id_input: str
```

- *Type:* str

---

##### `ai_bots_migration_opt_out`<sup>Required</sup> <a name="ai_bots_migration_opt_out" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.aiBotsMigrationOptOut"></a>

```python
ai_bots_migration_opt_out: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `ai_bots_protection`<sup>Required</sup> <a name="ai_bots_protection" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.aiBotsProtection"></a>

```python
ai_bots_protection: str
```

- *Type:* str

---

##### `aisearch`<sup>Required</sup> <a name="aisearch" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.aisearch"></a>

```python
aisearch: str
```

- *Type:* str

---

##### `ai_training`<sup>Required</sup> <a name="ai_training" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.aiTraining"></a>

```python
ai_training: str
```

- *Type:* str

---

##### `ai_user`<sup>Required</sup> <a name="ai_user" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.aiUser"></a>

```python
ai_user: str
```

- *Type:* str

---

##### `auto_update_model`<sup>Required</sup> <a name="auto_update_model" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.autoUpdateModel"></a>

```python
auto_update_model: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `bm_cookie_enabled`<sup>Required</sup> <a name="bm_cookie_enabled" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.bmCookieEnabled"></a>

```python
bm_cookie_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `bot_preference_sync_enabled`<sup>Required</sup> <a name="bot_preference_sync_enabled" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.botPreferenceSyncEnabled"></a>

```python
bot_preference_sync_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `cf_robots_variant`<sup>Required</sup> <a name="cf_robots_variant" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.cfRobotsVariant"></a>

```python
cf_robots_variant: str
```

- *Type:* str

---

##### `content_bots_protection`<sup>Required</sup> <a name="content_bots_protection" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.contentBotsProtection"></a>

```python
content_bots_protection: str
```

- *Type:* str

---

##### `crawler_protection`<sup>Required</sup> <a name="crawler_protection" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.crawlerProtection"></a>

```python
crawler_protection: str
```

- *Type:* str

---

##### `enable_js`<sup>Required</sup> <a name="enable_js" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.enableJs"></a>

```python
enable_js: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `fight_mode`<sup>Required</sup> <a name="fight_mode" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.fightMode"></a>

```python
fight_mode: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `is_robots_txt_managed`<sup>Required</sup> <a name="is_robots_txt_managed" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.isRobotsTxtManaged"></a>

```python
is_robots_txt_managed: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `jsd_api_results_enabled`<sup>Required</sup> <a name="jsd_api_results_enabled" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.jsdApiResultsEnabled"></a>

```python
jsd_api_results_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `optimize_wordpress`<sup>Required</sup> <a name="optimize_wordpress" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.optimizeWordpress"></a>

```python
optimize_wordpress: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `sbfm_definitely_automated`<sup>Required</sup> <a name="sbfm_definitely_automated" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.sbfmDefinitelyAutomated"></a>

```python
sbfm_definitely_automated: str
```

- *Type:* str

---

##### `sbfm_likely_automated`<sup>Required</sup> <a name="sbfm_likely_automated" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.sbfmLikelyAutomated"></a>

```python
sbfm_likely_automated: str
```

- *Type:* str

---

##### `sbfm_static_resource_protection`<sup>Required</sup> <a name="sbfm_static_resource_protection" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.sbfmStaticResourceProtection"></a>

```python
sbfm_static_resource_protection: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `sbfm_verified_bots`<sup>Required</sup> <a name="sbfm_verified_bots" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.sbfmVerifiedBots"></a>

```python
sbfm_verified_bots: str
```

- *Type:* str

---

##### `suppress_session_score`<sup>Required</sup> <a name="suppress_session_score" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.suppressSessionScore"></a>

```python
suppress_session_score: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `zone_id`<sup>Required</sup> <a name="zone_id" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.zoneId"></a>

```python
zone_id: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagement.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-cloudflare.botManagement.BotManagement.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### BotManagementAiAgents <a name="BotManagementAiAgents" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgents"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgents.Initializer"></a>

```python
from cdktn_provider_cloudflare import bot_management

botManagement.BotManagementAiAgents(
  anthropic_agent: str = None,
  google_agent: str = None,
  instinct: str = None,
  muse: str = None,
  openai_agent: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgents.property.anthropicAgent">anthropic_agent</a></code> | <code>str</code> | Action to apply to one supported personal AI agent. Available values: "disabled", "block", "only_on_ad_pages". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgents.property.googleAgent">google_agent</a></code> | <code>str</code> | Action to apply to one supported personal AI agent. Available values: "disabled", "block", "only_on_ad_pages". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgents.property.instinct">instinct</a></code> | <code>str</code> | Action to apply to one supported personal AI agent. Available values: "disabled", "block", "only_on_ad_pages". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgents.property.muse">muse</a></code> | <code>str</code> | Action to apply to one supported personal AI agent. Available values: "disabled", "block", "only_on_ad_pages". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgents.property.openaiAgent">openai_agent</a></code> | <code>str</code> | Action to apply to one supported personal AI agent. Available values: "disabled", "block", "only_on_ad_pages". |

---

##### `anthropic_agent`<sup>Optional</sup> <a name="anthropic_agent" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgents.property.anthropicAgent"></a>

```python
anthropic_agent: str
```

- *Type:* str

Action to apply to one supported personal AI agent. Available values: "disabled", "block", "only_on_ad_pages".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#anthropic_agent | BotManagement#anthropic_agent}

---

##### `google_agent`<sup>Optional</sup> <a name="google_agent" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgents.property.googleAgent"></a>

```python
google_agent: str
```

- *Type:* str

Action to apply to one supported personal AI agent. Available values: "disabled", "block", "only_on_ad_pages".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#google_agent | BotManagement#google_agent}

---

##### `instinct`<sup>Optional</sup> <a name="instinct" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgents.property.instinct"></a>

```python
instinct: str
```

- *Type:* str

Action to apply to one supported personal AI agent. Available values: "disabled", "block", "only_on_ad_pages".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#instinct | BotManagement#instinct}

---

##### `muse`<sup>Optional</sup> <a name="muse" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgents.property.muse"></a>

```python
muse: str
```

- *Type:* str

Action to apply to one supported personal AI agent. Available values: "disabled", "block", "only_on_ad_pages".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#muse | BotManagement#muse}

---

##### `openai_agent`<sup>Optional</sup> <a name="openai_agent" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgents.property.openaiAgent"></a>

```python
openai_agent: str
```

- *Type:* str

Action to apply to one supported personal AI agent. Available values: "disabled", "block", "only_on_ad_pages".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#openai_agent | BotManagement#openai_agent}

---

### BotManagementConfig <a name="BotManagementConfig" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.Initializer"></a>

```python
from cdktn_provider_cloudflare import bot_management

botManagement.BotManagementConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  zone_id: str,
  ai_agents: BotManagementAiAgents = None,
  ai_bots_migration_opt_out: bool | IResolvable = None,
  ai_bots_protection: str = None,
  aisearch: str = None,
  ai_training: str = None,
  ai_user: str = None,
  auto_update_model: bool | IResolvable = None,
  bm_cookie_enabled: bool | IResolvable = None,
  bot_preference_sync_enabled: bool | IResolvable = None,
  cf_robots_variant: str = None,
  content_bots_protection: str = None,
  crawler_protection: str = None,
  enable_js: bool | IResolvable = None,
  fight_mode: bool | IResolvable = None,
  is_robots_txt_managed: bool | IResolvable = None,
  jsd_api_results_enabled: bool | IResolvable = None,
  optimize_wordpress: bool | IResolvable = None,
  sbfm_definitely_automated: str = None,
  sbfm_likely_automated: str = None,
  sbfm_static_resource_protection: bool | IResolvable = None,
  sbfm_verified_bots: str = None,
  suppress_session_score: bool | IResolvable = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.zoneId">zone_id</a></code> | <code>str</code> | Identifier. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.aiAgents">ai_agents</a></code> | <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgents">BotManagementAiAgents</a></code> | Configure blocking behavior for supported personal AI agents. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.aiBotsMigrationOptOut">ai_bots_migration_opt_out</a></code> | <code>bool \| cdktn.IResolvable</code> | Temporary migration flag tracking zones opted out of AI bots managed-rule updates. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.aiBotsProtection">ai_bots_protection</a></code> | <code>str</code> | Enable rule to block AI Scrapers and Crawlers. Available values: "block", "disabled", "only_on_ad_pages". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.aisearch">aisearch</a></code> | <code>str</code> | Configure robots.txt policy for AI search bots. Available values: "disabled", "block", "only_on_ad_pages". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.aiTraining">ai_training</a></code> | <code>str</code> | Configure robots.txt policy for AI model training bots. Available values: "disabled", "disallow", "block", "only_on_ad_pages". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.aiUser">ai_user</a></code> | <code>str</code> | Configure robots.txt policy for AI assistant and agent bots. Available values: "disabled", "block", "only_on_ad_pages". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.autoUpdateModel">auto_update_model</a></code> | <code>bool \| cdktn.IResolvable</code> | Automatically update to the newest bot detection models created by Cloudflare as they are released. [Learn more.](https://developers.cloudflare.com/bots/reference/machine-learning-models#model-versions-and-release-notes). |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.bmCookieEnabled">bm_cookie_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Indicates that the bot management cookie can be placed on end user devices accessing the site. Defaults to true. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.botPreferenceSyncEnabled">bot_preference_sync_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Enable Bot Preference Sync for this zone. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.cfRobotsVariant">cf_robots_variant</a></code> | <code>str</code> | Specifies the Robots Access Control License variant to use. Available values: "off", "policy_only". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.contentBotsProtection">content_bots_protection</a></code> | <code>str</code> | Enable rule to block content bots. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.crawlerProtection">crawler_protection</a></code> | <code>str</code> | Enable rule to punish AI Scrapers and Crawlers via a link maze. Available values: "enabled", "disabled". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.enableJs">enable_js</a></code> | <code>bool \| cdktn.IResolvable</code> | Use lightweight, invisible JavaScript detections to improve Bot Management. [Learn more about JavaScript Detections](https://developers.cloudflare.com/bots/reference/javascript-detections/). |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.fightMode">fight_mode</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether to enable Bot Fight Mode. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.isRobotsTxtManaged">is_robots_txt_managed</a></code> | <code>bool \| cdktn.IResolvable</code> | Enable cloudflare managed robots.txt. If an existing robots.txt is detected, then managed robots.txt will be prepended to the existing robots.txt. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.jsdApiResultsEnabled">jsd_api_results_enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether to use JavaScript Detection results submitted through the API for this zone. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.optimizeWordpress">optimize_wordpress</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether to optimize Super Bot Fight Mode protections for Wordpress. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.sbfmDefinitelyAutomated">sbfm_definitely_automated</a></code> | <code>str</code> | Super Bot Fight Mode (SBFM) action to take on definitely automated requests. Available values: "allow", "block", "managed_challenge". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.sbfmLikelyAutomated">sbfm_likely_automated</a></code> | <code>str</code> | Super Bot Fight Mode (SBFM) action to take on likely automated requests. Available values: "allow", "block", "managed_challenge". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.sbfmStaticResourceProtection">sbfm_static_resource_protection</a></code> | <code>bool \| cdktn.IResolvable</code> | Super Bot Fight Mode (SBFM) to enable static resource protection. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.sbfmVerifiedBots">sbfm_verified_bots</a></code> | <code>str</code> | Super Bot Fight Mode (SBFM) action to take on verified bots requests. Available values: "allow", "block". |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.suppressSessionScore">suppress_session_score</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether to disable tracking the highest bot score for a session in the Bot Management cookie. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `zone_id`<sup>Required</sup> <a name="zone_id" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.zoneId"></a>

```python
zone_id: str
```

- *Type:* str

Identifier.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#zone_id | BotManagement#zone_id}

---

##### `ai_agents`<sup>Optional</sup> <a name="ai_agents" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.aiAgents"></a>

```python
ai_agents: BotManagementAiAgents
```

- *Type:* <a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgents">BotManagementAiAgents</a>

Configure blocking behavior for supported personal AI agents.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#ai_agents | BotManagement#ai_agents}

---

##### `ai_bots_migration_opt_out`<sup>Optional</sup> <a name="ai_bots_migration_opt_out" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.aiBotsMigrationOptOut"></a>

```python
ai_bots_migration_opt_out: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Temporary migration flag tracking zones opted out of AI bots managed-rule updates.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#ai_bots_migration_opt_out | BotManagement#ai_bots_migration_opt_out}

---

##### `ai_bots_protection`<sup>Optional</sup> <a name="ai_bots_protection" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.aiBotsProtection"></a>

```python
ai_bots_protection: str
```

- *Type:* str

Enable rule to block AI Scrapers and Crawlers. Available values: "block", "disabled", "only_on_ad_pages".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#ai_bots_protection | BotManagement#ai_bots_protection}

---

##### `aisearch`<sup>Optional</sup> <a name="aisearch" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.aisearch"></a>

```python
aisearch: str
```

- *Type:* str

Configure robots.txt policy for AI search bots. Available values: "disabled", "block", "only_on_ad_pages".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#aisearch | BotManagement#aisearch}

---

##### `ai_training`<sup>Optional</sup> <a name="ai_training" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.aiTraining"></a>

```python
ai_training: str
```

- *Type:* str

Configure robots.txt policy for AI model training bots. Available values: "disabled", "disallow", "block", "only_on_ad_pages".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#ai_training | BotManagement#ai_training}

---

##### `ai_user`<sup>Optional</sup> <a name="ai_user" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.aiUser"></a>

```python
ai_user: str
```

- *Type:* str

Configure robots.txt policy for AI assistant and agent bots. Available values: "disabled", "block", "only_on_ad_pages".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#ai_user | BotManagement#ai_user}

---

##### `auto_update_model`<sup>Optional</sup> <a name="auto_update_model" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.autoUpdateModel"></a>

```python
auto_update_model: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Automatically update to the newest bot detection models created by Cloudflare as they are released. [Learn more.](https://developers.cloudflare.com/bots/reference/machine-learning-models#model-versions-and-release-notes).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#auto_update_model | BotManagement#auto_update_model}

---

##### `bm_cookie_enabled`<sup>Optional</sup> <a name="bm_cookie_enabled" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.bmCookieEnabled"></a>

```python
bm_cookie_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Indicates that the bot management cookie can be placed on end user devices accessing the site. Defaults to true.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#bm_cookie_enabled | BotManagement#bm_cookie_enabled}

---

##### `bot_preference_sync_enabled`<sup>Optional</sup> <a name="bot_preference_sync_enabled" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.botPreferenceSyncEnabled"></a>

```python
bot_preference_sync_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Enable Bot Preference Sync for this zone.

When enabled, Cloudflare can serve robots.txt content derived from the zone's AI Search, AI User, and AI Training preferences.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#bot_preference_sync_enabled | BotManagement#bot_preference_sync_enabled}

---

##### `cf_robots_variant`<sup>Optional</sup> <a name="cf_robots_variant" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.cfRobotsVariant"></a>

```python
cf_robots_variant: str
```

- *Type:* str

Specifies the Robots Access Control License variant to use. Available values: "off", "policy_only".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#cf_robots_variant | BotManagement#cf_robots_variant}

---

##### `content_bots_protection`<sup>Optional</sup> <a name="content_bots_protection" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.contentBotsProtection"></a>

```python
content_bots_protection: str
```

- *Type:* str

Enable rule to block content bots.

When enabled, blocks automated traffic with low bot scores, excluding safe verified bot categories. Exceptions should be managed via skip rules.
Available values: "block", "disabled".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#content_bots_protection | BotManagement#content_bots_protection}

---

##### `crawler_protection`<sup>Optional</sup> <a name="crawler_protection" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.crawlerProtection"></a>

```python
crawler_protection: str
```

- *Type:* str

Enable rule to punish AI Scrapers and Crawlers via a link maze. Available values: "enabled", "disabled".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#crawler_protection | BotManagement#crawler_protection}

---

##### `enable_js`<sup>Optional</sup> <a name="enable_js" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.enableJs"></a>

```python
enable_js: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Use lightweight, invisible JavaScript detections to improve Bot Management. [Learn more about JavaScript Detections](https://developers.cloudflare.com/bots/reference/javascript-detections/).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#enable_js | BotManagement#enable_js}

---

##### `fight_mode`<sup>Optional</sup> <a name="fight_mode" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.fightMode"></a>

```python
fight_mode: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether to enable Bot Fight Mode.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#fight_mode | BotManagement#fight_mode}

---

##### `is_robots_txt_managed`<sup>Optional</sup> <a name="is_robots_txt_managed" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.isRobotsTxtManaged"></a>

```python
is_robots_txt_managed: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Enable cloudflare managed robots.txt. If an existing robots.txt is detected, then managed robots.txt will be prepended to the existing robots.txt.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#is_robots_txt_managed | BotManagement#is_robots_txt_managed}

---

##### `jsd_api_results_enabled`<sup>Optional</sup> <a name="jsd_api_results_enabled" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.jsdApiResultsEnabled"></a>

```python
jsd_api_results_enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether to use JavaScript Detection results submitted through the API for this zone.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#jsd_api_results_enabled | BotManagement#jsd_api_results_enabled}

---

##### `optimize_wordpress`<sup>Optional</sup> <a name="optimize_wordpress" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.optimizeWordpress"></a>

```python
optimize_wordpress: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether to optimize Super Bot Fight Mode protections for Wordpress.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#optimize_wordpress | BotManagement#optimize_wordpress}

---

##### `sbfm_definitely_automated`<sup>Optional</sup> <a name="sbfm_definitely_automated" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.sbfmDefinitelyAutomated"></a>

```python
sbfm_definitely_automated: str
```

- *Type:* str

Super Bot Fight Mode (SBFM) action to take on definitely automated requests. Available values: "allow", "block", "managed_challenge".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#sbfm_definitely_automated | BotManagement#sbfm_definitely_automated}

---

##### `sbfm_likely_automated`<sup>Optional</sup> <a name="sbfm_likely_automated" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.sbfmLikelyAutomated"></a>

```python
sbfm_likely_automated: str
```

- *Type:* str

Super Bot Fight Mode (SBFM) action to take on likely automated requests. Available values: "allow", "block", "managed_challenge".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#sbfm_likely_automated | BotManagement#sbfm_likely_automated}

---

##### `sbfm_static_resource_protection`<sup>Optional</sup> <a name="sbfm_static_resource_protection" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.sbfmStaticResourceProtection"></a>

```python
sbfm_static_resource_protection: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Super Bot Fight Mode (SBFM) to enable static resource protection.

Enable if static resources on your application need bot protection.
Note: Static resource protection can also result in legitimate traffic being blocked.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#sbfm_static_resource_protection | BotManagement#sbfm_static_resource_protection}

---

##### `sbfm_verified_bots`<sup>Optional</sup> <a name="sbfm_verified_bots" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.sbfmVerifiedBots"></a>

```python
sbfm_verified_bots: str
```

- *Type:* str

Super Bot Fight Mode (SBFM) action to take on verified bots requests. Available values: "allow", "block".

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#sbfm_verified_bots | BotManagement#sbfm_verified_bots}

---

##### `suppress_session_score`<sup>Optional</sup> <a name="suppress_session_score" id="@cdktn/provider-cloudflare.botManagement.BotManagementConfig.property.suppressSessionScore"></a>

```python
suppress_session_score: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether to disable tracking the highest bot score for a session in the Bot Management cookie.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/bot_management#suppress_session_score | BotManagement#suppress_session_score}

---

### BotManagementStaleZoneConfiguration <a name="BotManagementStaleZoneConfiguration" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfiguration.Initializer"></a>

```python
from cdktn_provider_cloudflare import bot_management

botManagement.BotManagementStaleZoneConfiguration()
```


## Classes <a name="Classes" id="Classes"></a>

### BotManagementAiAgentsOutputReference <a name="BotManagementAiAgentsOutputReference" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.Initializer"></a>

```python
from cdktn_provider_cloudflare import bot_management

botManagement.BotManagementAiAgentsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.resetAnthropicAgent">reset_anthropic_agent</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.resetGoogleAgent">reset_google_agent</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.resetInstinct">reset_instinct</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.resetMuse">reset_muse</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.resetOpenaiAgent">reset_openai_agent</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_anthropic_agent` <a name="reset_anthropic_agent" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.resetAnthropicAgent"></a>

```python
def reset_anthropic_agent() -> None
```

##### `reset_google_agent` <a name="reset_google_agent" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.resetGoogleAgent"></a>

```python
def reset_google_agent() -> None
```

##### `reset_instinct` <a name="reset_instinct" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.resetInstinct"></a>

```python
def reset_instinct() -> None
```

##### `reset_muse` <a name="reset_muse" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.resetMuse"></a>

```python
def reset_muse() -> None
```

##### `reset_openai_agent` <a name="reset_openai_agent" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.resetOpenaiAgent"></a>

```python
def reset_openai_agent() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.anthropicAgentInput">anthropic_agent_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.googleAgentInput">google_agent_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.instinctInput">instinct_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.museInput">muse_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.openaiAgentInput">openai_agent_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.anthropicAgent">anthropic_agent</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.googleAgent">google_agent</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.instinct">instinct</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.muse">muse</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.openaiAgent">openai_agent</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgents">BotManagementAiAgents</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `anthropic_agent_input`<sup>Optional</sup> <a name="anthropic_agent_input" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.anthropicAgentInput"></a>

```python
anthropic_agent_input: str
```

- *Type:* str

---

##### `google_agent_input`<sup>Optional</sup> <a name="google_agent_input" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.googleAgentInput"></a>

```python
google_agent_input: str
```

- *Type:* str

---

##### `instinct_input`<sup>Optional</sup> <a name="instinct_input" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.instinctInput"></a>

```python
instinct_input: str
```

- *Type:* str

---

##### `muse_input`<sup>Optional</sup> <a name="muse_input" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.museInput"></a>

```python
muse_input: str
```

- *Type:* str

---

##### `openai_agent_input`<sup>Optional</sup> <a name="openai_agent_input" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.openaiAgentInput"></a>

```python
openai_agent_input: str
```

- *Type:* str

---

##### `anthropic_agent`<sup>Required</sup> <a name="anthropic_agent" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.anthropicAgent"></a>

```python
anthropic_agent: str
```

- *Type:* str

---

##### `google_agent`<sup>Required</sup> <a name="google_agent" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.googleAgent"></a>

```python
google_agent: str
```

- *Type:* str

---

##### `instinct`<sup>Required</sup> <a name="instinct" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.instinct"></a>

```python
instinct: str
```

- *Type:* str

---

##### `muse`<sup>Required</sup> <a name="muse" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.muse"></a>

```python
muse: str
```

- *Type:* str

---

##### `openai_agent`<sup>Required</sup> <a name="openai_agent" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.openaiAgent"></a>

```python
openai_agent: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-cloudflare.botManagement.BotManagementAiAgentsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | BotManagementAiAgents
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-cloudflare.botManagement.BotManagementAiAgents">BotManagementAiAgents</a>

---


### BotManagementStaleZoneConfigurationOutputReference <a name="BotManagementStaleZoneConfigurationOutputReference" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.Initializer"></a>

```python
from cdktn_provider_cloudflare import bot_management

botManagement.BotManagementStaleZoneConfigurationOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.property.fightMode">fight_mode</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.property.optimizeWordpress">optimize_wordpress</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.property.sbfmDefinitelyAutomated">sbfm_definitely_automated</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.property.sbfmLikelyAutomated">sbfm_likely_automated</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.property.sbfmStaticResourceProtection">sbfm_static_resource_protection</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.property.sbfmVerifiedBots">sbfm_verified_bots</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.property.suppressSessionScore">suppress_session_score</a></code> | <code>cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfiguration">BotManagementStaleZoneConfiguration</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `fight_mode`<sup>Required</sup> <a name="fight_mode" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.property.fightMode"></a>

```python
fight_mode: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `optimize_wordpress`<sup>Required</sup> <a name="optimize_wordpress" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.property.optimizeWordpress"></a>

```python
optimize_wordpress: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `sbfm_definitely_automated`<sup>Required</sup> <a name="sbfm_definitely_automated" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.property.sbfmDefinitelyAutomated"></a>

```python
sbfm_definitely_automated: str
```

- *Type:* str

---

##### `sbfm_likely_automated`<sup>Required</sup> <a name="sbfm_likely_automated" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.property.sbfmLikelyAutomated"></a>

```python
sbfm_likely_automated: str
```

- *Type:* str

---

##### `sbfm_static_resource_protection`<sup>Required</sup> <a name="sbfm_static_resource_protection" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.property.sbfmStaticResourceProtection"></a>

```python
sbfm_static_resource_protection: str
```

- *Type:* str

---

##### `sbfm_verified_bots`<sup>Required</sup> <a name="sbfm_verified_bots" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.property.sbfmVerifiedBots"></a>

```python
sbfm_verified_bots: str
```

- *Type:* str

---

##### `suppress_session_score`<sup>Required</sup> <a name="suppress_session_score" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.property.suppressSessionScore"></a>

```python
suppress_session_score: IResolvable
```

- *Type:* cdktn.IResolvable

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfigurationOutputReference.property.internalValue"></a>

```python
internal_value: BotManagementStaleZoneConfiguration
```

- *Type:* <a href="#@cdktn/provider-cloudflare.botManagement.BotManagementStaleZoneConfiguration">BotManagementStaleZoneConfiguration</a>

---



