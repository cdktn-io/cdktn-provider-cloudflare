# `securityTxt` Submodule <a name="`securityTxt` Submodule" id="@cdktn/provider-cloudflare.securityTxt"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### SecurityTxt <a name="SecurityTxt" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt"></a>

- *Implements:* software.constructs.IConstruct, software.constructs.IDependable, io.cdktn.cdktn.ITerraformResource, io.cdktn.cdktn.ITerraformDependable, io.cdktn.cdktn.ITerraformAddressable, io.cdktn.cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt | cloudflare_security_txt}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer"></a>

```java
import io.cdktn.providers.cloudflare.security_txt.SecurityTxt;

SecurityTxt.Builder.create(Construct scope, java.lang.String id)
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .contact(java.util.List<java.lang.String>)
    .enabled(java.lang.Boolean|IResolvable)
    .expires(java.lang.String)
    .zoneId(java.lang.String)
//  .acknowledgments(java.util.List<java.lang.String>)
//  .canonical(java.util.List<java.lang.String>)
//  .encryption(java.util.List<java.lang.String>)
//  .hiring(java.util.List<java.lang.String>)
//  .policy(java.util.List<java.lang.String>)
//  .preferredLanguages(java.lang.String)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.contact">contact</a></code> | <code>java.util.List<java.lang.String></code> | Methods that researchers should use for reporting vulnerabilities. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether or not to serve the security.txt file in this zone. If false, security.txt requests will pass through to the origin server. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.expires">expires</a></code> | <code>java.lang.String</code> | RFC3339-formatted date and time string indicating the time that, after which, the contents of the security.txt file should be considered stale. It is recommended that this value is less than a year into the future. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.zoneId">zoneId</a></code> | <code>java.lang.String</code> | Identifier. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.acknowledgments">acknowledgments</a></code> | <code>java.util.List<java.lang.String></code> | Link(s) to a page where security researchers are recognised for their reports. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.canonical">canonical</a></code> | <code>java.util.List<java.lang.String></code> | Canonical URI where the security.txt file is located. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.encryption">encryption</a></code> | <code>java.util.List<java.lang.String></code> | URI(s) pointing to a location where an encryption key that researchers should use for encrypted communications can be retrieved. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.hiring">hiring</a></code> | <code>java.util.List<java.lang.String></code> | Link(s) to any security-related job positions. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.policy">policy</a></code> | <code>java.util.List<java.lang.String></code> | Link(s) to where a vulnerability disclosure policy is located. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.preferredLanguages">preferredLanguages</a></code> | <code>java.lang.String</code> | Comma-separated list of natural languages that are preferred when submitting security reports. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.id"></a>

- *Type:* java.lang.String

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.connection"></a>

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.count"></a>

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.dependsOn"></a>

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.forEach"></a>

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.lifecycle"></a>

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.provisioners"></a>

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `contact`<sup>Required</sup> <a name="contact" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.contact"></a>

- *Type:* java.util.List<java.lang.String>

Methods that researchers should use for reporting vulnerabilities.

Can be a URI for an email address, phone number, or URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#contact | SecurityTxt#contact}

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.enabled"></a>

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether or not to serve the security.txt file in this zone. If false, security.txt requests will pass through to the origin server.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#enabled | SecurityTxt#enabled}

---

##### `expires`<sup>Required</sup> <a name="expires" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.expires"></a>

- *Type:* java.lang.String

RFC3339-formatted date and time string indicating the time that, after which, the contents of the security.txt file should be considered stale. It is recommended that this value is less than a year into the future.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#expires | SecurityTxt#expires}

---

##### `zoneId`<sup>Required</sup> <a name="zoneId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.zoneId"></a>

- *Type:* java.lang.String

Identifier.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#zone_id | SecurityTxt#zone_id}

---

##### `acknowledgments`<sup>Optional</sup> <a name="acknowledgments" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.acknowledgments"></a>

- *Type:* java.util.List<java.lang.String>

Link(s) to a page where security researchers are recognised for their reports.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#acknowledgments | SecurityTxt#acknowledgments}

---

##### `canonical`<sup>Optional</sup> <a name="canonical" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.canonical"></a>

- *Type:* java.util.List<java.lang.String>

Canonical URI where the security.txt file is located.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#canonical | SecurityTxt#canonical}

---

##### `encryption`<sup>Optional</sup> <a name="encryption" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.encryption"></a>

- *Type:* java.util.List<java.lang.String>

URI(s) pointing to a location where an encryption key that researchers should use for encrypted communications can be retrieved.

The key itself must not appear in this field.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#encryption | SecurityTxt#encryption}

---

##### `hiring`<sup>Optional</sup> <a name="hiring" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.hiring"></a>

- *Type:* java.util.List<java.lang.String>

Link(s) to any security-related job positions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#hiring | SecurityTxt#hiring}

---

##### `policy`<sup>Optional</sup> <a name="policy" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.policy"></a>

- *Type:* java.util.List<java.lang.String>

Link(s) to where a vulnerability disclosure policy is located.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#policy | SecurityTxt#policy}

---

##### `preferredLanguages`<sup>Optional</sup> <a name="preferredLanguages" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.preferredLanguages"></a>

- *Type:* java.lang.String

Comma-separated list of natural languages that are preferred when submitting security reports.

Language codes should be as defined in RFC5646.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#preferred_languages | SecurityTxt#preferred_languages}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toHclTerraform">toHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addMoveTarget">addMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.hasResourceMove">hasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.importFrom">importFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.instanceFqn">instanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveFromId">moveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveTo">moveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveToId">moveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetAcknowledgments">resetAcknowledgments</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetCanonical">resetCanonical</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetEncryption">resetEncryption</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetHiring">resetHiring</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetPolicy">resetPolicy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetPreferredLanguages">resetPreferredLanguages</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.with"></a>

```java
public IConstruct with(IMixin... mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.with.parameter.mixins"></a>

- *Type:* software.constructs.IMixin...

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addOverride"></a>

```java
public void addOverride(java.lang.String path, java.lang.Object value)
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addOverride.parameter.path"></a>

- *Type:* java.lang.String

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addOverride.parameter.value"></a>

- *Type:* java.lang.Object

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.overrideLogicalId"></a>

```java
public void overrideLogicalId(java.lang.String newLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* java.lang.String

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetOverrideLogicalId"></a>

```java
public void resetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toHclTerraform"></a>

```java
public java.lang.Object toHclTerraform()
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toMetadata"></a>

```java
public java.lang.Object toMetadata()
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toTerraform"></a>

```java
public java.lang.Object toTerraform()
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addDependsOn"></a>

```java
public void addDependsOn(ITerraformDependable dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addDependsOn.parameter.dependency"></a>

- *Type:* io.cdktn.cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addMoveTarget"></a>

```java
public void addMoveTarget(java.lang.String moveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addMoveTarget.parameter.moveTarget"></a>

- *Type:* java.lang.String

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getAnyMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getAnyMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanAttribute"></a>

```java
public IResolvable getBooleanAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Boolean> getBooleanMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getListAttribute"></a>

```java
public java.util.List<java.lang.String> getListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberAttribute"></a>

```java
public java.lang.Number getNumberAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberListAttribute"></a>

```java
public java.util.List<java.lang.Number> getNumberListAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.Number> getNumberMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringAttribute"></a>

```java
public java.lang.String getStringAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringMapAttribute"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getStringMapAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.hasResourceMove"></a>

```java
public TerraformResourceMoveByTarget|TerraformResourceMoveById hasResourceMove()
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.importFrom"></a>

```java
public void importFrom(java.lang.String id)
public void importFrom(java.lang.String id, TerraformProvider provider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.importFrom.parameter.id"></a>

- *Type:* java.lang.String

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.importFrom.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.instanceFqn"></a>

```java
public java.lang.String instanceFqn(java.lang.String|java.lang.Number key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.instanceFqn.parameter.key"></a>

- *Type:* java.lang.String|java.lang.Number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.interpolationForAttribute"></a>

```java
public IResolvable interpolationForAttribute(java.lang.String terraformAttribute)
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* java.lang.String

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveFromId"></a>

```java
public void moveFromId(java.lang.String id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveFromId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveTo"></a>

```java
public void moveTo(java.lang.String moveTarget)
public void moveTo(java.lang.String moveTarget, java.lang.String|java.lang.Number index)
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveTo.parameter.moveTarget"></a>

- *Type:* java.lang.String

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveTo.parameter.index"></a>

- *Type:* java.lang.String|java.lang.Number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveToId"></a>

```java
public void moveToId(java.lang.String id)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveToId.parameter.id"></a>

- *Type:* java.lang.String

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `resetAcknowledgments` <a name="resetAcknowledgments" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetAcknowledgments"></a>

```java
public void resetAcknowledgments()
```

##### `resetCanonical` <a name="resetCanonical" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetCanonical"></a>

```java
public void resetCanonical()
```

##### `resetEncryption` <a name="resetEncryption" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetEncryption"></a>

```java
public void resetEncryption()
```

##### `resetHiring` <a name="resetHiring" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetHiring"></a>

```java
public void resetHiring()
```

##### `resetPolicy` <a name="resetPolicy" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetPolicy"></a>

```java
public void resetPolicy()
```

##### `resetPreferredLanguages` <a name="resetPreferredLanguages" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetPreferredLanguages"></a>

```java
public void resetPreferredLanguages()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformResource">isTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a SecurityTxt resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isConstruct"></a>

```java
import io.cdktn.providers.cloudflare.security_txt.SecurityTxt;

SecurityTxt.isConstruct(java.lang.Object x)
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

- *Type:* java.lang.Object

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformElement"></a>

```java
import io.cdktn.providers.cloudflare.security_txt.SecurityTxt;

SecurityTxt.isTerraformElement(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformElement.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformResource"></a>

```java
import io.cdktn.providers.cloudflare.security_txt.SecurityTxt;

SecurityTxt.isTerraformResource(java.lang.Object x)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformResource.parameter.x"></a>

- *Type:* java.lang.Object

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport"></a>

```java
import io.cdktn.providers.cloudflare.security_txt.SecurityTxt;

SecurityTxt.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId),SecurityTxt.generateConfigForImport(Construct scope, java.lang.String importToId, java.lang.String importFromId, TerraformProvider provider)
```

Generates CDKTN code for importing a SecurityTxt resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport.parameter.scope"></a>

- *Type:* software.constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport.parameter.importToId"></a>

- *Type:* java.lang.String

The construct id used in the generated config for the SecurityTxt to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport.parameter.importFromId"></a>

- *Type:* java.lang.String

The id of the existing SecurityTxt that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport.parameter.provider"></a>

- *Type:* io.cdktn.cdktn.TerraformProvider

? Optional instance of the provider where the SecurityTxt to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.cdktfStack">cdktfStack</a></code> | <code>io.cdktn.cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.fqn">fqn</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformResourceType">terraformResourceType</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>io.cdktn.cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.dependsOn">dependsOn</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.acknowledgmentsInput">acknowledgmentsInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.canonicalInput">canonicalInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.contactInput">contactInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.enabledInput">enabledInput</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.encryptionInput">encryptionInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.expiresInput">expiresInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.hiringInput">hiringInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.policyInput">policyInput</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.preferredLanguagesInput">preferredLanguagesInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.zoneIdInput">zoneIdInput</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.acknowledgments">acknowledgments</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.canonical">canonical</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.contact">contact</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.encryption">encryption</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.expires">expires</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.hiring">hiring</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.policy">policy</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.preferredLanguages">preferredLanguages</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.zoneId">zoneId</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.cdktfStack"></a>

```java
public TerraformStack getCdktfStack();
```

- *Type:* io.cdktn.cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.fqn"></a>

```java
public java.lang.String getFqn();
```

- *Type:* java.lang.String

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.friendlyUniqueId"></a>

```java
public java.lang.String getFriendlyUniqueId();
```

- *Type:* java.lang.String

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformMetaArguments"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getTerraformMetaArguments();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformResourceType"></a>

```java
public java.lang.String getTerraformResourceType();
```

- *Type:* java.lang.String

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformGeneratorMetadata"></a>

```java
public TerraformProviderGeneratorMetadata getTerraformGeneratorMetadata();
```

- *Type:* io.cdktn.cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.dependsOn"></a>

```java
public java.util.List<java.lang.String> getDependsOn();
```

- *Type:* java.util.List<java.lang.String>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

##### `acknowledgmentsInput`<sup>Optional</sup> <a name="acknowledgmentsInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.acknowledgmentsInput"></a>

```java
public java.util.List<java.lang.String> getAcknowledgmentsInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `canonicalInput`<sup>Optional</sup> <a name="canonicalInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.canonicalInput"></a>

```java
public java.util.List<java.lang.String> getCanonicalInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `contactInput`<sup>Optional</sup> <a name="contactInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.contactInput"></a>

```java
public java.util.List<java.lang.String> getContactInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.enabledInput"></a>

```java
public java.lang.Boolean|IResolvable getEnabledInput();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `encryptionInput`<sup>Optional</sup> <a name="encryptionInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.encryptionInput"></a>

```java
public java.util.List<java.lang.String> getEncryptionInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `expiresInput`<sup>Optional</sup> <a name="expiresInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.expiresInput"></a>

```java
public java.lang.String getExpiresInput();
```

- *Type:* java.lang.String

---

##### `hiringInput`<sup>Optional</sup> <a name="hiringInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.hiringInput"></a>

```java
public java.util.List<java.lang.String> getHiringInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `policyInput`<sup>Optional</sup> <a name="policyInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.policyInput"></a>

```java
public java.util.List<java.lang.String> getPolicyInput();
```

- *Type:* java.util.List<java.lang.String>

---

##### `preferredLanguagesInput`<sup>Optional</sup> <a name="preferredLanguagesInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.preferredLanguagesInput"></a>

```java
public java.lang.String getPreferredLanguagesInput();
```

- *Type:* java.lang.String

---

##### `zoneIdInput`<sup>Optional</sup> <a name="zoneIdInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.zoneIdInput"></a>

```java
public java.lang.String getZoneIdInput();
```

- *Type:* java.lang.String

---

##### `acknowledgments`<sup>Required</sup> <a name="acknowledgments" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.acknowledgments"></a>

```java
public java.util.List<java.lang.String> getAcknowledgments();
```

- *Type:* java.util.List<java.lang.String>

---

##### `canonical`<sup>Required</sup> <a name="canonical" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.canonical"></a>

```java
public java.util.List<java.lang.String> getCanonical();
```

- *Type:* java.util.List<java.lang.String>

---

##### `contact`<sup>Required</sup> <a name="contact" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.contact"></a>

```java
public java.util.List<java.lang.String> getContact();
```

- *Type:* java.util.List<java.lang.String>

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

---

##### `encryption`<sup>Required</sup> <a name="encryption" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.encryption"></a>

```java
public java.util.List<java.lang.String> getEncryption();
```

- *Type:* java.util.List<java.lang.String>

---

##### `expires`<sup>Required</sup> <a name="expires" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.expires"></a>

```java
public java.lang.String getExpires();
```

- *Type:* java.lang.String

---

##### `hiring`<sup>Required</sup> <a name="hiring" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.hiring"></a>

```java
public java.util.List<java.lang.String> getHiring();
```

- *Type:* java.util.List<java.lang.String>

---

##### `policy`<sup>Required</sup> <a name="policy" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.policy"></a>

```java
public java.util.List<java.lang.String> getPolicy();
```

- *Type:* java.util.List<java.lang.String>

---

##### `preferredLanguages`<sup>Required</sup> <a name="preferredLanguages" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.preferredLanguages"></a>

```java
public java.lang.String getPreferredLanguages();
```

- *Type:* java.lang.String

---

##### `zoneId`<sup>Required</sup> <a name="zoneId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.zoneId"></a>

```java
public java.lang.String getZoneId();
```

- *Type:* java.lang.String

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.tfResourceType">tfResourceType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.tfResourceType"></a>

```java
public java.lang.String getTfResourceType();
```

- *Type:* java.lang.String

---

## Structs <a name="Structs" id="Structs"></a>

### SecurityTxtConfig <a name="SecurityTxtConfig" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.Initializer"></a>

```java
import io.cdktn.providers.cloudflare.security_txt.SecurityTxtConfig;

SecurityTxtConfig.builder()
//  .connection(SSHProvisionerConnection|WinrmProvisionerConnection)
//  .count(java.lang.Number|TerraformCount)
//  .dependsOn(java.util.List<ITerraformDependable>)
//  .forEach(ITerraformIterator)
//  .lifecycle(TerraformResourceLifecycle)
//  .provider(TerraformProvider)
//  .provisioners(java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner>)
    .contact(java.util.List<java.lang.String>)
    .enabled(java.lang.Boolean|IResolvable)
    .expires(java.lang.String)
    .zoneId(java.lang.String)
//  .acknowledgments(java.util.List<java.lang.String>)
//  .canonical(java.util.List<java.lang.String>)
//  .encryption(java.util.List<java.lang.String>)
//  .hiring(java.util.List<java.lang.String>)
//  .policy(java.util.List<java.lang.String>)
//  .preferredLanguages(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.connection">connection</a></code> | <code>io.cdktn.cdktn.SSHProvisionerConnection\|io.cdktn.cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.count">count</a></code> | <code>java.lang.Number\|io.cdktn.cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.dependsOn">dependsOn</a></code> | <code>java.util.List<io.cdktn.cdktn.ITerraformDependable></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.forEach">forEach</a></code> | <code>io.cdktn.cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.lifecycle">lifecycle</a></code> | <code>io.cdktn.cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.provider">provider</a></code> | <code>io.cdktn.cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.provisioners">provisioners</a></code> | <code>java.util.List<io.cdktn.cdktn.FileProvisioner\|io.cdktn.cdktn.LocalExecProvisioner\|io.cdktn.cdktn.RemoteExecProvisioner></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.contact">contact</a></code> | <code>java.util.List<java.lang.String></code> | Methods that researchers should use for reporting vulnerabilities. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.enabled">enabled</a></code> | <code>java.lang.Boolean\|io.cdktn.cdktn.IResolvable</code> | Whether or not to serve the security.txt file in this zone. If false, security.txt requests will pass through to the origin server. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.expires">expires</a></code> | <code>java.lang.String</code> | RFC3339-formatted date and time string indicating the time that, after which, the contents of the security.txt file should be considered stale. It is recommended that this value is less than a year into the future. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.zoneId">zoneId</a></code> | <code>java.lang.String</code> | Identifier. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.acknowledgments">acknowledgments</a></code> | <code>java.util.List<java.lang.String></code> | Link(s) to a page where security researchers are recognised for their reports. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.canonical">canonical</a></code> | <code>java.util.List<java.lang.String></code> | Canonical URI where the security.txt file is located. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.encryption">encryption</a></code> | <code>java.util.List<java.lang.String></code> | URI(s) pointing to a location where an encryption key that researchers should use for encrypted communications can be retrieved. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.hiring">hiring</a></code> | <code>java.util.List<java.lang.String></code> | Link(s) to any security-related job positions. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.policy">policy</a></code> | <code>java.util.List<java.lang.String></code> | Link(s) to where a vulnerability disclosure policy is located. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.preferredLanguages">preferredLanguages</a></code> | <code>java.lang.String</code> | Comma-separated list of natural languages that are preferred when submitting security reports. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.connection"></a>

```java
public SSHProvisionerConnection|WinrmProvisionerConnection getConnection();
```

- *Type:* io.cdktn.cdktn.SSHProvisionerConnection|io.cdktn.cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.count"></a>

```java
public java.lang.Number|TerraformCount getCount();
```

- *Type:* java.lang.Number|io.cdktn.cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.dependsOn"></a>

```java
public java.util.List<ITerraformDependable> getDependsOn();
```

- *Type:* java.util.List<io.cdktn.cdktn.ITerraformDependable>

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.forEach"></a>

```java
public ITerraformIterator getForEach();
```

- *Type:* io.cdktn.cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.lifecycle"></a>

```java
public TerraformResourceLifecycle getLifecycle();
```

- *Type:* io.cdktn.cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.provider"></a>

```java
public TerraformProvider getProvider();
```

- *Type:* io.cdktn.cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.provisioners"></a>

```java
public java.util.List<FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner> getProvisioners();
```

- *Type:* java.util.List<io.cdktn.cdktn.FileProvisioner|io.cdktn.cdktn.LocalExecProvisioner|io.cdktn.cdktn.RemoteExecProvisioner>

---

##### `contact`<sup>Required</sup> <a name="contact" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.contact"></a>

```java
public java.util.List<java.lang.String> getContact();
```

- *Type:* java.util.List<java.lang.String>

Methods that researchers should use for reporting vulnerabilities.

Can be a URI for an email address, phone number, or URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#contact | SecurityTxt#contact}

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.enabled"></a>

```java
public java.lang.Boolean|IResolvable getEnabled();
```

- *Type:* java.lang.Boolean|io.cdktn.cdktn.IResolvable

Whether or not to serve the security.txt file in this zone. If false, security.txt requests will pass through to the origin server.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#enabled | SecurityTxt#enabled}

---

##### `expires`<sup>Required</sup> <a name="expires" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.expires"></a>

```java
public java.lang.String getExpires();
```

- *Type:* java.lang.String

RFC3339-formatted date and time string indicating the time that, after which, the contents of the security.txt file should be considered stale. It is recommended that this value is less than a year into the future.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#expires | SecurityTxt#expires}

---

##### `zoneId`<sup>Required</sup> <a name="zoneId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.zoneId"></a>

```java
public java.lang.String getZoneId();
```

- *Type:* java.lang.String

Identifier.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#zone_id | SecurityTxt#zone_id}

---

##### `acknowledgments`<sup>Optional</sup> <a name="acknowledgments" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.acknowledgments"></a>

```java
public java.util.List<java.lang.String> getAcknowledgments();
```

- *Type:* java.util.List<java.lang.String>

Link(s) to a page where security researchers are recognised for their reports.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#acknowledgments | SecurityTxt#acknowledgments}

---

##### `canonical`<sup>Optional</sup> <a name="canonical" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.canonical"></a>

```java
public java.util.List<java.lang.String> getCanonical();
```

- *Type:* java.util.List<java.lang.String>

Canonical URI where the security.txt file is located.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#canonical | SecurityTxt#canonical}

---

##### `encryption`<sup>Optional</sup> <a name="encryption" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.encryption"></a>

```java
public java.util.List<java.lang.String> getEncryption();
```

- *Type:* java.util.List<java.lang.String>

URI(s) pointing to a location where an encryption key that researchers should use for encrypted communications can be retrieved.

The key itself must not appear in this field.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#encryption | SecurityTxt#encryption}

---

##### `hiring`<sup>Optional</sup> <a name="hiring" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.hiring"></a>

```java
public java.util.List<java.lang.String> getHiring();
```

- *Type:* java.util.List<java.lang.String>

Link(s) to any security-related job positions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#hiring | SecurityTxt#hiring}

---

##### `policy`<sup>Optional</sup> <a name="policy" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.policy"></a>

```java
public java.util.List<java.lang.String> getPolicy();
```

- *Type:* java.util.List<java.lang.String>

Link(s) to where a vulnerability disclosure policy is located.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#policy | SecurityTxt#policy}

---

##### `preferredLanguages`<sup>Optional</sup> <a name="preferredLanguages" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.preferredLanguages"></a>

```java
public java.lang.String getPreferredLanguages();
```

- *Type:* java.lang.String

Comma-separated list of natural languages that are preferred when submitting security reports.

Language codes should be as defined in RFC5646.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#preferred_languages | SecurityTxt#preferred_languages}

---



