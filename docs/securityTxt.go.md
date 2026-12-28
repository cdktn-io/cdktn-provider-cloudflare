# `securityTxt` Submodule <a name="`securityTxt` Submodule" id="@cdktn/provider-cloudflare.securityTxt"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### SecurityTxt <a name="SecurityTxt" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt | cloudflare_security_txt}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cloudflare-go/cloudflare/v17/securitytxt"

securitytxt.NewSecurityTxt(scope Construct, id *string, config SecurityTxtConfig) SecurityTxt
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig">SecurityTxtConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.config"></a>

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

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `ResetAcknowledgments` <a name="ResetAcknowledgments" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetAcknowledgments"></a>

```go
func ResetAcknowledgments()
```

##### `ResetCanonical` <a name="ResetCanonical" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetCanonical"></a>

```go
func ResetCanonical()
```

##### `ResetEncryption` <a name="ResetEncryption" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetEncryption"></a>

```go
func ResetEncryption()
```

##### `ResetHiring` <a name="ResetHiring" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetHiring"></a>

```go
func ResetHiring()
```

##### `ResetPolicy` <a name="ResetPolicy" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetPolicy"></a>

```go
func ResetPolicy()
```

##### `ResetPreferredLanguages` <a name="ResetPreferredLanguages" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetPreferredLanguages"></a>

```go
func ResetPreferredLanguages()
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

```go
import "github.com/cdktn-io/cdktn-provider-cloudflare-go/cloudflare/v17/securitytxt"

securitytxt.SecurityTxt_IsConstruct(x interface{}) *bool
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

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cloudflare-go/cloudflare/v17/securitytxt"

securitytxt.SecurityTxt_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cloudflare-go/cloudflare/v17/securitytxt"

securitytxt.SecurityTxt_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cloudflare-go/cloudflare/v17/securitytxt"

securitytxt.SecurityTxt_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a SecurityTxt resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the SecurityTxt to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing SecurityTxt that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the SecurityTxt to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.acknowledgmentsInput">AcknowledgmentsInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.canonicalInput">CanonicalInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.contactInput">ContactInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.enabledInput">EnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.encryptionInput">EncryptionInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.expiresInput">ExpiresInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.hiringInput">HiringInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.policyInput">PolicyInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.preferredLanguagesInput">PreferredLanguagesInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.zoneIdInput">ZoneIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.acknowledgments">Acknowledgments</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.canonical">Canonical</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.contact">Contact</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.enabled">Enabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.encryption">Encryption</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.expires">Expires</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.hiring">Hiring</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.policy">Policy</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.preferredLanguages">PreferredLanguages</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.zoneId">ZoneId</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `AcknowledgmentsInput`<sup>Optional</sup> <a name="AcknowledgmentsInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.acknowledgmentsInput"></a>

```go
func AcknowledgmentsInput() *[]*string
```

- *Type:* *[]*string

---

##### `CanonicalInput`<sup>Optional</sup> <a name="CanonicalInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.canonicalInput"></a>

```go
func CanonicalInput() *[]*string
```

- *Type:* *[]*string

---

##### `ContactInput`<sup>Optional</sup> <a name="ContactInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.contactInput"></a>

```go
func ContactInput() *[]*string
```

- *Type:* *[]*string

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.enabledInput"></a>

```go
func EnabledInput() interface{}
```

- *Type:* interface{}

---

##### `EncryptionInput`<sup>Optional</sup> <a name="EncryptionInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.encryptionInput"></a>

```go
func EncryptionInput() *[]*string
```

- *Type:* *[]*string

---

##### `ExpiresInput`<sup>Optional</sup> <a name="ExpiresInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.expiresInput"></a>

```go
func ExpiresInput() *string
```

- *Type:* *string

---

##### `HiringInput`<sup>Optional</sup> <a name="HiringInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.hiringInput"></a>

```go
func HiringInput() *[]*string
```

- *Type:* *[]*string

---

##### `PolicyInput`<sup>Optional</sup> <a name="PolicyInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.policyInput"></a>

```go
func PolicyInput() *[]*string
```

- *Type:* *[]*string

---

##### `PreferredLanguagesInput`<sup>Optional</sup> <a name="PreferredLanguagesInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.preferredLanguagesInput"></a>

```go
func PreferredLanguagesInput() *string
```

- *Type:* *string

---

##### `ZoneIdInput`<sup>Optional</sup> <a name="ZoneIdInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.zoneIdInput"></a>

```go
func ZoneIdInput() *string
```

- *Type:* *string

---

##### `Acknowledgments`<sup>Required</sup> <a name="Acknowledgments" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.acknowledgments"></a>

```go
func Acknowledgments() *[]*string
```

- *Type:* *[]*string

---

##### `Canonical`<sup>Required</sup> <a name="Canonical" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.canonical"></a>

```go
func Canonical() *[]*string
```

- *Type:* *[]*string

---

##### `Contact`<sup>Required</sup> <a name="Contact" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.contact"></a>

```go
func Contact() *[]*string
```

- *Type:* *[]*string

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.enabled"></a>

```go
func Enabled() interface{}
```

- *Type:* interface{}

---

##### `Encryption`<sup>Required</sup> <a name="Encryption" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.encryption"></a>

```go
func Encryption() *[]*string
```

- *Type:* *[]*string

---

##### `Expires`<sup>Required</sup> <a name="Expires" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.expires"></a>

```go
func Expires() *string
```

- *Type:* *string

---

##### `Hiring`<sup>Required</sup> <a name="Hiring" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.hiring"></a>

```go
func Hiring() *[]*string
```

- *Type:* *[]*string

---

##### `Policy`<sup>Required</sup> <a name="Policy" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.policy"></a>

```go
func Policy() *[]*string
```

- *Type:* *[]*string

---

##### `PreferredLanguages`<sup>Required</sup> <a name="PreferredLanguages" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.preferredLanguages"></a>

```go
func PreferredLanguages() *string
```

- *Type:* *string

---

##### `ZoneId`<sup>Required</sup> <a name="ZoneId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.zoneId"></a>

```go
func ZoneId() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### SecurityTxtConfig <a name="SecurityTxtConfig" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cloudflare-go/cloudflare/v17/securitytxt"

&securitytxt.SecurityTxtConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	Contact: *[]*string,
	Enabled: interface{},
	Expires: *string,
	ZoneId: *string,
	Acknowledgments: *[]*string,
	Canonical: *[]*string,
	Encryption: *[]*string,
	Hiring: *[]*string,
	Policy: *[]*string,
	PreferredLanguages: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.contact">Contact</a></code> | <code>*[]*string</code> | Methods that researchers should use for reporting vulnerabilities. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.enabled">Enabled</a></code> | <code>interface{}</code> | Whether or not to serve the security.txt file in this zone. If false, security.txt requests will pass through to the origin server. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.expires">Expires</a></code> | <code>*string</code> | RFC3339-formatted date and time string indicating the time that, after which, the contents of the security.txt file should be considered stale. It is recommended that this value is less than a year into the future. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.zoneId">ZoneId</a></code> | <code>*string</code> | Identifier. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.acknowledgments">Acknowledgments</a></code> | <code>*[]*string</code> | Link(s) to a page where security researchers are recognised for their reports. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.canonical">Canonical</a></code> | <code>*[]*string</code> | Canonical URI where the security.txt file is located. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.encryption">Encryption</a></code> | <code>*[]*string</code> | URI(s) pointing to a location where an encryption key that researchers should use for encrypted communications can be retrieved. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.hiring">Hiring</a></code> | <code>*[]*string</code> | Link(s) to any security-related job positions. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.policy">Policy</a></code> | <code>*[]*string</code> | Link(s) to where a vulnerability disclosure policy is located. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.preferredLanguages">PreferredLanguages</a></code> | <code>*string</code> | Comma-separated list of natural languages that are preferred when submitting security reports. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Contact`<sup>Required</sup> <a name="Contact" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.contact"></a>

```go
Contact *[]*string
```

- *Type:* *[]*string

Methods that researchers should use for reporting vulnerabilities.

Can be a URI for an email address, phone number, or URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#contact | SecurityTxt#contact}

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.enabled"></a>

```go
Enabled interface{}
```

- *Type:* interface{}

Whether or not to serve the security.txt file in this zone. If false, security.txt requests will pass through to the origin server.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#enabled | SecurityTxt#enabled}

---

##### `Expires`<sup>Required</sup> <a name="Expires" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.expires"></a>

```go
Expires *string
```

- *Type:* *string

RFC3339-formatted date and time string indicating the time that, after which, the contents of the security.txt file should be considered stale. It is recommended that this value is less than a year into the future.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#expires | SecurityTxt#expires}

---

##### `ZoneId`<sup>Required</sup> <a name="ZoneId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.zoneId"></a>

```go
ZoneId *string
```

- *Type:* *string

Identifier.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#zone_id | SecurityTxt#zone_id}

---

##### `Acknowledgments`<sup>Optional</sup> <a name="Acknowledgments" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.acknowledgments"></a>

```go
Acknowledgments *[]*string
```

- *Type:* *[]*string

Link(s) to a page where security researchers are recognised for their reports.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#acknowledgments | SecurityTxt#acknowledgments}

---

##### `Canonical`<sup>Optional</sup> <a name="Canonical" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.canonical"></a>

```go
Canonical *[]*string
```

- *Type:* *[]*string

Canonical URI where the security.txt file is located.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#canonical | SecurityTxt#canonical}

---

##### `Encryption`<sup>Optional</sup> <a name="Encryption" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.encryption"></a>

```go
Encryption *[]*string
```

- *Type:* *[]*string

URI(s) pointing to a location where an encryption key that researchers should use for encrypted communications can be retrieved.

The key itself must not appear in this field.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#encryption | SecurityTxt#encryption}

---

##### `Hiring`<sup>Optional</sup> <a name="Hiring" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.hiring"></a>

```go
Hiring *[]*string
```

- *Type:* *[]*string

Link(s) to any security-related job positions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#hiring | SecurityTxt#hiring}

---

##### `Policy`<sup>Optional</sup> <a name="Policy" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.policy"></a>

```go
Policy *[]*string
```

- *Type:* *[]*string

Link(s) to where a vulnerability disclosure policy is located.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#policy | SecurityTxt#policy}

---

##### `PreferredLanguages`<sup>Optional</sup> <a name="PreferredLanguages" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.preferredLanguages"></a>

```go
PreferredLanguages *string
```

- *Type:* *string

Comma-separated list of natural languages that are preferred when submitting security reports.

Language codes should be as defined in RFC5646.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#preferred_languages | SecurityTxt#preferred_languages}

---



