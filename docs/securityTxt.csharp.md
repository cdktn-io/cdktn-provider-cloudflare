# `securityTxt` Submodule <a name="`securityTxt` Submodule" id="@cdktn/provider-cloudflare.securityTxt"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### SecurityTxt <a name="SecurityTxt" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt | cloudflare_security_txt}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Cloudflare;

new SecurityTxt(Construct Scope, string Id, SecurityTxtConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig">SecurityTxtConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig">SecurityTxtConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetAcknowledgments">ResetAcknowledgments</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetCanonical">ResetCanonical</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetEncryption">ResetEncryption</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetHiring">ResetHiring</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetPolicy">ResetPolicy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetPreferredLanguages">ResetPreferredLanguages</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addMoveTarget"></a>

```csharp
private void AddMoveTarget(string MoveTarget)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.hasResourceMove"></a>

```csharp
private TerraformResourceMoveByTarget|TerraformResourceMoveById HasResourceMove()
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.importFrom"></a>

```csharp
private void ImportFrom(string Id, TerraformProvider Provider = null)
```

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.importFrom.parameter.id"></a>

- *Type:* string

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.importFrom.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveFromId"></a>

```csharp
private void MoveFromId(string Id)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveTo"></a>

```csharp
private void MoveTo(string MoveTarget, string|double Index = null)
```

Moves this resource to the target resource given by moveTarget.

###### `MoveTarget`<sup>Required</sup> <a name="MoveTarget" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `Index`<sup>Optional</sup> <a name="Index" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveTo.parameter.index"></a>

- *Type:* string|double

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveToId"></a>

```csharp
private void MoveToId(string Id)
```

Moves this resource to the resource corresponding to "id".

###### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `ResetAcknowledgments` <a name="ResetAcknowledgments" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetAcknowledgments"></a>

```csharp
private void ResetAcknowledgments()
```

##### `ResetCanonical` <a name="ResetCanonical" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetCanonical"></a>

```csharp
private void ResetCanonical()
```

##### `ResetEncryption` <a name="ResetEncryption" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetEncryption"></a>

```csharp
private void ResetEncryption()
```

##### `ResetHiring` <a name="ResetHiring" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetHiring"></a>

```csharp
private void ResetHiring()
```

##### `ResetPolicy` <a name="ResetPolicy" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetPolicy"></a>

```csharp
private void ResetPolicy()
```

##### `ResetPreferredLanguages` <a name="ResetPreferredLanguages" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetPreferredLanguages"></a>

```csharp
private void ResetPreferredLanguages()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a SecurityTxt resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Cloudflare;

SecurityTxt.IsConstruct(object X);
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

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Cloudflare;

SecurityTxt.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformResource"></a>

```csharp
using Io.Cdktn.Providers.Cloudflare;

SecurityTxt.IsTerraformResource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformResource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Cloudflare;

SecurityTxt.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a SecurityTxt resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the SecurityTxt to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing SecurityTxt that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the SecurityTxt to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.acknowledgmentsInput">AcknowledgmentsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.canonicalInput">CanonicalInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.contactInput">ContactInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.enabledInput">EnabledInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.encryptionInput">EncryptionInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.expiresInput">ExpiresInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.hiringInput">HiringInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.policyInput">PolicyInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.preferredLanguagesInput">PreferredLanguagesInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.zoneIdInput">ZoneIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.acknowledgments">Acknowledgments</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.canonical">Canonical</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.contact">Contact</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.encryption">Encryption</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.expires">Expires</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.hiring">Hiring</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.policy">Policy</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.preferredLanguages">PreferredLanguages</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.zoneId">ZoneId</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `AcknowledgmentsInput`<sup>Optional</sup> <a name="AcknowledgmentsInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.acknowledgmentsInput"></a>

```csharp
public string[] AcknowledgmentsInput { get; }
```

- *Type:* string[]

---

##### `CanonicalInput`<sup>Optional</sup> <a name="CanonicalInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.canonicalInput"></a>

```csharp
public string[] CanonicalInput { get; }
```

- *Type:* string[]

---

##### `ContactInput`<sup>Optional</sup> <a name="ContactInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.contactInput"></a>

```csharp
public string[] ContactInput { get; }
```

- *Type:* string[]

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.enabledInput"></a>

```csharp
public bool|IResolvable EnabledInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `EncryptionInput`<sup>Optional</sup> <a name="EncryptionInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.encryptionInput"></a>

```csharp
public string[] EncryptionInput { get; }
```

- *Type:* string[]

---

##### `ExpiresInput`<sup>Optional</sup> <a name="ExpiresInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.expiresInput"></a>

```csharp
public string ExpiresInput { get; }
```

- *Type:* string

---

##### `HiringInput`<sup>Optional</sup> <a name="HiringInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.hiringInput"></a>

```csharp
public string[] HiringInput { get; }
```

- *Type:* string[]

---

##### `PolicyInput`<sup>Optional</sup> <a name="PolicyInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.policyInput"></a>

```csharp
public string[] PolicyInput { get; }
```

- *Type:* string[]

---

##### `PreferredLanguagesInput`<sup>Optional</sup> <a name="PreferredLanguagesInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.preferredLanguagesInput"></a>

```csharp
public string PreferredLanguagesInput { get; }
```

- *Type:* string

---

##### `ZoneIdInput`<sup>Optional</sup> <a name="ZoneIdInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.zoneIdInput"></a>

```csharp
public string ZoneIdInput { get; }
```

- *Type:* string

---

##### `Acknowledgments`<sup>Required</sup> <a name="Acknowledgments" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.acknowledgments"></a>

```csharp
public string[] Acknowledgments { get; }
```

- *Type:* string[]

---

##### `Canonical`<sup>Required</sup> <a name="Canonical" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.canonical"></a>

```csharp
public string[] Canonical { get; }
```

- *Type:* string[]

---

##### `Contact`<sup>Required</sup> <a name="Contact" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.contact"></a>

```csharp
public string[] Contact { get; }
```

- *Type:* string[]

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `Encryption`<sup>Required</sup> <a name="Encryption" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.encryption"></a>

```csharp
public string[] Encryption { get; }
```

- *Type:* string[]

---

##### `Expires`<sup>Required</sup> <a name="Expires" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.expires"></a>

```csharp
public string Expires { get; }
```

- *Type:* string

---

##### `Hiring`<sup>Required</sup> <a name="Hiring" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.hiring"></a>

```csharp
public string[] Hiring { get; }
```

- *Type:* string[]

---

##### `Policy`<sup>Required</sup> <a name="Policy" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.policy"></a>

```csharp
public string[] Policy { get; }
```

- *Type:* string[]

---

##### `PreferredLanguages`<sup>Required</sup> <a name="PreferredLanguages" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.preferredLanguages"></a>

```csharp
public string PreferredLanguages { get; }
```

- *Type:* string

---

##### `ZoneId`<sup>Required</sup> <a name="ZoneId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.zoneId"></a>

```csharp
public string ZoneId { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### SecurityTxtConfig <a name="SecurityTxtConfig" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Cloudflare;

new SecurityTxtConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string[] Contact,
    bool|IResolvable Enabled,
    string Expires,
    string ZoneId,
    string[] Acknowledgments = null,
    string[] Canonical = null,
    string[] Encryption = null,
    string[] Hiring = null,
    string[] Policy = null,
    string PreferredLanguages = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.contact">Contact</a></code> | <code>string[]</code> | Methods that researchers should use for reporting vulnerabilities. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.enabled">Enabled</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Whether or not to serve the security.txt file in this zone. If false, security.txt requests will pass through to the origin server. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.expires">Expires</a></code> | <code>string</code> | RFC3339-formatted date and time string indicating the time that, after which, the contents of the security.txt file should be considered stale. It is recommended that this value is less than a year into the future. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.zoneId">ZoneId</a></code> | <code>string</code> | Identifier. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.acknowledgments">Acknowledgments</a></code> | <code>string[]</code> | Link(s) to a page where security researchers are recognised for their reports. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.canonical">Canonical</a></code> | <code>string[]</code> | Canonical URI where the security.txt file is located. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.encryption">Encryption</a></code> | <code>string[]</code> | URI(s) pointing to a location where an encryption key that researchers should use for encrypted communications can be retrieved. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.hiring">Hiring</a></code> | <code>string[]</code> | Link(s) to any security-related job positions. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.policy">Policy</a></code> | <code>string[]</code> | Link(s) to where a vulnerability disclosure policy is located. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.preferredLanguages">PreferredLanguages</a></code> | <code>string</code> | Comma-separated list of natural languages that are preferred when submitting security reports. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `Contact`<sup>Required</sup> <a name="Contact" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.contact"></a>

```csharp
public string[] Contact { get; set; }
```

- *Type:* string[]

Methods that researchers should use for reporting vulnerabilities.

Can be a URI for an email address, phone number, or URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#contact | SecurityTxt#contact}

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.enabled"></a>

```csharp
public bool|IResolvable Enabled { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Whether or not to serve the security.txt file in this zone. If false, security.txt requests will pass through to the origin server.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#enabled | SecurityTxt#enabled}

---

##### `Expires`<sup>Required</sup> <a name="Expires" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.expires"></a>

```csharp
public string Expires { get; set; }
```

- *Type:* string

RFC3339-formatted date and time string indicating the time that, after which, the contents of the security.txt file should be considered stale. It is recommended that this value is less than a year into the future.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#expires | SecurityTxt#expires}

---

##### `ZoneId`<sup>Required</sup> <a name="ZoneId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.zoneId"></a>

```csharp
public string ZoneId { get; set; }
```

- *Type:* string

Identifier.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#zone_id | SecurityTxt#zone_id}

---

##### `Acknowledgments`<sup>Optional</sup> <a name="Acknowledgments" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.acknowledgments"></a>

```csharp
public string[] Acknowledgments { get; set; }
```

- *Type:* string[]

Link(s) to a page where security researchers are recognised for their reports.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#acknowledgments | SecurityTxt#acknowledgments}

---

##### `Canonical`<sup>Optional</sup> <a name="Canonical" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.canonical"></a>

```csharp
public string[] Canonical { get; set; }
```

- *Type:* string[]

Canonical URI where the security.txt file is located.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#canonical | SecurityTxt#canonical}

---

##### `Encryption`<sup>Optional</sup> <a name="Encryption" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.encryption"></a>

```csharp
public string[] Encryption { get; set; }
```

- *Type:* string[]

URI(s) pointing to a location where an encryption key that researchers should use for encrypted communications can be retrieved.

The key itself must not appear in this field.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#encryption | SecurityTxt#encryption}

---

##### `Hiring`<sup>Optional</sup> <a name="Hiring" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.hiring"></a>

```csharp
public string[] Hiring { get; set; }
```

- *Type:* string[]

Link(s) to any security-related job positions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#hiring | SecurityTxt#hiring}

---

##### `Policy`<sup>Optional</sup> <a name="Policy" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.policy"></a>

```csharp
public string[] Policy { get; set; }
```

- *Type:* string[]

Link(s) to where a vulnerability disclosure policy is located.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#policy | SecurityTxt#policy}

---

##### `PreferredLanguages`<sup>Optional</sup> <a name="PreferredLanguages" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.preferredLanguages"></a>

```csharp
public string PreferredLanguages { get; set; }
```

- *Type:* string

Comma-separated list of natural languages that are preferred when submitting security reports.

Language codes should be as defined in RFC5646.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#preferred_languages | SecurityTxt#preferred_languages}

---



