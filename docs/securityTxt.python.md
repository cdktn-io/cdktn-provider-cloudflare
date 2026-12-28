# `securityTxt` Submodule <a name="`securityTxt` Submodule" id="@cdktn/provider-cloudflare.securityTxt"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### SecurityTxt <a name="SecurityTxt" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt | cloudflare_security_txt}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer"></a>

```python
from cdktn_provider_cloudflare import security_txt

securityTxt.SecurityTxt(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  contact: typing.List[str],
  enabled: bool | IResolvable,
  expires: str,
  zone_id: str,
  acknowledgments: typing.List[str] = None,
  canonical: typing.List[str] = None,
  encryption: typing.List[str] = None,
  hiring: typing.List[str] = None,
  policy: typing.List[str] = None,
  preferred_languages: str = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.contact">contact</a></code> | <code>typing.List[str]</code> | Methods that researchers should use for reporting vulnerabilities. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether or not to serve the security.txt file in this zone. If false, security.txt requests will pass through to the origin server. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.expires">expires</a></code> | <code>str</code> | RFC3339-formatted date and time string indicating the time that, after which, the contents of the security.txt file should be considered stale. It is recommended that this value is less than a year into the future. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.zoneId">zone_id</a></code> | <code>str</code> | Identifier. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.acknowledgments">acknowledgments</a></code> | <code>typing.List[str]</code> | Link(s) to a page where security researchers are recognised for their reports. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.canonical">canonical</a></code> | <code>typing.List[str]</code> | Canonical URI where the security.txt file is located. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.encryption">encryption</a></code> | <code>typing.List[str]</code> | URI(s) pointing to a location where an encryption key that researchers should use for encrypted communications can be retrieved. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.hiring">hiring</a></code> | <code>typing.List[str]</code> | Link(s) to any security-related job positions. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.policy">policy</a></code> | <code>typing.List[str]</code> | Link(s) to where a vulnerability disclosure policy is located. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.preferredLanguages">preferred_languages</a></code> | <code>str</code> | Comma-separated list of natural languages that are preferred when submitting security reports. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `contact`<sup>Required</sup> <a name="contact" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.contact"></a>

- *Type:* typing.List[str]

Methods that researchers should use for reporting vulnerabilities.

Can be a URI for an email address, phone number, or URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#contact | SecurityTxt#contact}

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.enabled"></a>

- *Type:* bool | cdktn.IResolvable

Whether or not to serve the security.txt file in this zone. If false, security.txt requests will pass through to the origin server.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#enabled | SecurityTxt#enabled}

---

##### `expires`<sup>Required</sup> <a name="expires" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.expires"></a>

- *Type:* str

RFC3339-formatted date and time string indicating the time that, after which, the contents of the security.txt file should be considered stale. It is recommended that this value is less than a year into the future.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#expires | SecurityTxt#expires}

---

##### `zone_id`<sup>Required</sup> <a name="zone_id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.zoneId"></a>

- *Type:* str

Identifier.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#zone_id | SecurityTxt#zone_id}

---

##### `acknowledgments`<sup>Optional</sup> <a name="acknowledgments" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.acknowledgments"></a>

- *Type:* typing.List[str]

Link(s) to a page where security researchers are recognised for their reports.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#acknowledgments | SecurityTxt#acknowledgments}

---

##### `canonical`<sup>Optional</sup> <a name="canonical" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.canonical"></a>

- *Type:* typing.List[str]

Canonical URI where the security.txt file is located.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#canonical | SecurityTxt#canonical}

---

##### `encryption`<sup>Optional</sup> <a name="encryption" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.encryption"></a>

- *Type:* typing.List[str]

URI(s) pointing to a location where an encryption key that researchers should use for encrypted communications can be retrieved.

The key itself must not appear in this field.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#encryption | SecurityTxt#encryption}

---

##### `hiring`<sup>Optional</sup> <a name="hiring" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.hiring"></a>

- *Type:* typing.List[str]

Link(s) to any security-related job positions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#hiring | SecurityTxt#hiring}

---

##### `policy`<sup>Optional</sup> <a name="policy" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.policy"></a>

- *Type:* typing.List[str]

Link(s) to where a vulnerability disclosure policy is located.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#policy | SecurityTxt#policy}

---

##### `preferred_languages`<sup>Optional</sup> <a name="preferred_languages" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.preferredLanguages"></a>

- *Type:* str

Comma-separated list of natural languages that are preferred when submitting security reports.

Language codes should be as defined in RFC5646.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#preferred_languages | SecurityTxt#preferred_languages}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetAcknowledgments">reset_acknowledgments</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetCanonical">reset_canonical</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetEncryption">reset_encryption</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetHiring">reset_hiring</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetPolicy">reset_policy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetPreferredLanguages">reset_preferred_languages</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.with"></a>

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

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `reset_acknowledgments` <a name="reset_acknowledgments" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetAcknowledgments"></a>

```python
def reset_acknowledgments() -> None
```

##### `reset_canonical` <a name="reset_canonical" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetCanonical"></a>

```python
def reset_canonical() -> None
```

##### `reset_encryption` <a name="reset_encryption" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetEncryption"></a>

```python
def reset_encryption() -> None
```

##### `reset_hiring` <a name="reset_hiring" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetHiring"></a>

```python
def reset_hiring() -> None
```

##### `reset_policy` <a name="reset_policy" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetPolicy"></a>

```python
def reset_policy() -> None
```

##### `reset_preferred_languages` <a name="reset_preferred_languages" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetPreferredLanguages"></a>

```python
def reset_preferred_languages() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a SecurityTxt resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isConstruct"></a>

```python
from cdktn_provider_cloudflare import security_txt

securityTxt.SecurityTxt.is_construct(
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformElement"></a>

```python
from cdktn_provider_cloudflare import security_txt

securityTxt.SecurityTxt.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformResource"></a>

```python
from cdktn_provider_cloudflare import security_txt

securityTxt.SecurityTxt.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport"></a>

```python
from cdktn_provider_cloudflare import security_txt

securityTxt.SecurityTxt.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a SecurityTxt resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the SecurityTxt to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing SecurityTxt that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the SecurityTxt to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.acknowledgmentsInput">acknowledgments_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.canonicalInput">canonical_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.contactInput">contact_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.enabledInput">enabled_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.encryptionInput">encryption_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.expiresInput">expires_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.hiringInput">hiring_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.policyInput">policy_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.preferredLanguagesInput">preferred_languages_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.zoneIdInput">zone_id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.acknowledgments">acknowledgments</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.canonical">canonical</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.contact">contact</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.encryption">encryption</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.expires">expires</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.hiring">hiring</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.policy">policy</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.preferredLanguages">preferred_languages</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.zoneId">zone_id</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `acknowledgments_input`<sup>Optional</sup> <a name="acknowledgments_input" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.acknowledgmentsInput"></a>

```python
acknowledgments_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `canonical_input`<sup>Optional</sup> <a name="canonical_input" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.canonicalInput"></a>

```python
canonical_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `contact_input`<sup>Optional</sup> <a name="contact_input" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.contactInput"></a>

```python
contact_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `enabled_input`<sup>Optional</sup> <a name="enabled_input" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.enabledInput"></a>

```python
enabled_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `encryption_input`<sup>Optional</sup> <a name="encryption_input" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.encryptionInput"></a>

```python
encryption_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `expires_input`<sup>Optional</sup> <a name="expires_input" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.expiresInput"></a>

```python
expires_input: str
```

- *Type:* str

---

##### `hiring_input`<sup>Optional</sup> <a name="hiring_input" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.hiringInput"></a>

```python
hiring_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `policy_input`<sup>Optional</sup> <a name="policy_input" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.policyInput"></a>

```python
policy_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `preferred_languages_input`<sup>Optional</sup> <a name="preferred_languages_input" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.preferredLanguagesInput"></a>

```python
preferred_languages_input: str
```

- *Type:* str

---

##### `zone_id_input`<sup>Optional</sup> <a name="zone_id_input" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.zoneIdInput"></a>

```python
zone_id_input: str
```

- *Type:* str

---

##### `acknowledgments`<sup>Required</sup> <a name="acknowledgments" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.acknowledgments"></a>

```python
acknowledgments: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `canonical`<sup>Required</sup> <a name="canonical" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.canonical"></a>

```python
canonical: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `contact`<sup>Required</sup> <a name="contact" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.contact"></a>

```python
contact: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `encryption`<sup>Required</sup> <a name="encryption" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.encryption"></a>

```python
encryption: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `expires`<sup>Required</sup> <a name="expires" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.expires"></a>

```python
expires: str
```

- *Type:* str

---

##### `hiring`<sup>Required</sup> <a name="hiring" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.hiring"></a>

```python
hiring: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `policy`<sup>Required</sup> <a name="policy" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.policy"></a>

```python
policy: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `preferred_languages`<sup>Required</sup> <a name="preferred_languages" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.preferredLanguages"></a>

```python
preferred_languages: str
```

- *Type:* str

---

##### `zone_id`<sup>Required</sup> <a name="zone_id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.zoneId"></a>

```python
zone_id: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### SecurityTxtConfig <a name="SecurityTxtConfig" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.Initializer"></a>

```python
from cdktn_provider_cloudflare import security_txt

securityTxt.SecurityTxtConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  contact: typing.List[str],
  enabled: bool | IResolvable,
  expires: str,
  zone_id: str,
  acknowledgments: typing.List[str] = None,
  canonical: typing.List[str] = None,
  encryption: typing.List[str] = None,
  hiring: typing.List[str] = None,
  policy: typing.List[str] = None,
  preferred_languages: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.contact">contact</a></code> | <code>typing.List[str]</code> | Methods that researchers should use for reporting vulnerabilities. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.enabled">enabled</a></code> | <code>bool \| cdktn.IResolvable</code> | Whether or not to serve the security.txt file in this zone. If false, security.txt requests will pass through to the origin server. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.expires">expires</a></code> | <code>str</code> | RFC3339-formatted date and time string indicating the time that, after which, the contents of the security.txt file should be considered stale. It is recommended that this value is less than a year into the future. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.zoneId">zone_id</a></code> | <code>str</code> | Identifier. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.acknowledgments">acknowledgments</a></code> | <code>typing.List[str]</code> | Link(s) to a page where security researchers are recognised for their reports. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.canonical">canonical</a></code> | <code>typing.List[str]</code> | Canonical URI where the security.txt file is located. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.encryption">encryption</a></code> | <code>typing.List[str]</code> | URI(s) pointing to a location where an encryption key that researchers should use for encrypted communications can be retrieved. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.hiring">hiring</a></code> | <code>typing.List[str]</code> | Link(s) to any security-related job positions. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.policy">policy</a></code> | <code>typing.List[str]</code> | Link(s) to where a vulnerability disclosure policy is located. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.preferredLanguages">preferred_languages</a></code> | <code>str</code> | Comma-separated list of natural languages that are preferred when submitting security reports. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `contact`<sup>Required</sup> <a name="contact" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.contact"></a>

```python
contact: typing.List[str]
```

- *Type:* typing.List[str]

Methods that researchers should use for reporting vulnerabilities.

Can be a URI for an email address, phone number, or URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#contact | SecurityTxt#contact}

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.enabled"></a>

```python
enabled: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Whether or not to serve the security.txt file in this zone. If false, security.txt requests will pass through to the origin server.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#enabled | SecurityTxt#enabled}

---

##### `expires`<sup>Required</sup> <a name="expires" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.expires"></a>

```python
expires: str
```

- *Type:* str

RFC3339-formatted date and time string indicating the time that, after which, the contents of the security.txt file should be considered stale. It is recommended that this value is less than a year into the future.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#expires | SecurityTxt#expires}

---

##### `zone_id`<sup>Required</sup> <a name="zone_id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.zoneId"></a>

```python
zone_id: str
```

- *Type:* str

Identifier.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#zone_id | SecurityTxt#zone_id}

---

##### `acknowledgments`<sup>Optional</sup> <a name="acknowledgments" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.acknowledgments"></a>

```python
acknowledgments: typing.List[str]
```

- *Type:* typing.List[str]

Link(s) to a page where security researchers are recognised for their reports.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#acknowledgments | SecurityTxt#acknowledgments}

---

##### `canonical`<sup>Optional</sup> <a name="canonical" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.canonical"></a>

```python
canonical: typing.List[str]
```

- *Type:* typing.List[str]

Canonical URI where the security.txt file is located.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#canonical | SecurityTxt#canonical}

---

##### `encryption`<sup>Optional</sup> <a name="encryption" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.encryption"></a>

```python
encryption: typing.List[str]
```

- *Type:* typing.List[str]

URI(s) pointing to a location where an encryption key that researchers should use for encrypted communications can be retrieved.

The key itself must not appear in this field.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#encryption | SecurityTxt#encryption}

---

##### `hiring`<sup>Optional</sup> <a name="hiring" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.hiring"></a>

```python
hiring: typing.List[str]
```

- *Type:* typing.List[str]

Link(s) to any security-related job positions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#hiring | SecurityTxt#hiring}

---

##### `policy`<sup>Optional</sup> <a name="policy" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.policy"></a>

```python
policy: typing.List[str]
```

- *Type:* typing.List[str]

Link(s) to where a vulnerability disclosure policy is located.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#policy | SecurityTxt#policy}

---

##### `preferred_languages`<sup>Optional</sup> <a name="preferred_languages" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.preferredLanguages"></a>

```python
preferred_languages: str
```

- *Type:* str

Comma-separated list of natural languages that are preferred when submitting security reports.

Language codes should be as defined in RFC5646.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#preferred_languages | SecurityTxt#preferred_languages}

---



