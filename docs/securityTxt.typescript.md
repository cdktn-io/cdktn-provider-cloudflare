# `securityTxt` Submodule <a name="`securityTxt` Submodule" id="@cdktn/provider-cloudflare.securityTxt"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### SecurityTxt <a name="SecurityTxt" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt | cloudflare_security_txt}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer"></a>

```typescript
import { securityTxt } from '@cdktn/provider-cloudflare'

new securityTxt.SecurityTxt(scope: Construct, id: string, config: SecurityTxtConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig">SecurityTxtConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig">SecurityTxtConfig</a>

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

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `addMoveTarget` <a name="addMoveTarget" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addMoveTarget"></a>

```typescript
public addMoveTarget(moveTarget: string): void
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.addMoveTarget.parameter.moveTarget"></a>

- *Type:* string

The string move target that will correspond to this resource.

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `hasResourceMove` <a name="hasResourceMove" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.hasResourceMove"></a>

```typescript
public hasResourceMove(): TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `importFrom` <a name="importFrom" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.importFrom"></a>

```typescript
public importFrom(id: string, provider?: TerraformProvider): void
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.importFrom.parameter.id"></a>

- *Type:* string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `moveFromId` <a name="moveFromId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveFromId"></a>

```typescript
public moveFromId(id: string): void
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveFromId.parameter.id"></a>

- *Type:* string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `moveTo` <a name="moveTo" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveTo"></a>

```typescript
public moveTo(moveTarget: string, index?: string | number): void
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveTo.parameter.moveTarget"></a>

- *Type:* string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveTo.parameter.index"></a>

- *Type:* string | number

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `moveToId` <a name="moveToId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveToId"></a>

```typescript
public moveToId(id: string): void
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.moveToId.parameter.id"></a>

- *Type:* string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `resetAcknowledgments` <a name="resetAcknowledgments" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetAcknowledgments"></a>

```typescript
public resetAcknowledgments(): void
```

##### `resetCanonical` <a name="resetCanonical" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetCanonical"></a>

```typescript
public resetCanonical(): void
```

##### `resetEncryption` <a name="resetEncryption" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetEncryption"></a>

```typescript
public resetEncryption(): void
```

##### `resetHiring` <a name="resetHiring" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetHiring"></a>

```typescript
public resetHiring(): void
```

##### `resetPolicy` <a name="resetPolicy" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetPolicy"></a>

```typescript
public resetPolicy(): void
```

##### `resetPreferredLanguages` <a name="resetPreferredLanguages" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.resetPreferredLanguages"></a>

```typescript
public resetPreferredLanguages(): void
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

```typescript
import { securityTxt } from '@cdktn/provider-cloudflare'

securityTxt.SecurityTxt.isConstruct(x: any)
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

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformElement"></a>

```typescript
import { securityTxt } from '@cdktn/provider-cloudflare'

securityTxt.SecurityTxt.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformResource` <a name="isTerraformResource" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformResource"></a>

```typescript
import { securityTxt } from '@cdktn/provider-cloudflare'

securityTxt.SecurityTxt.isTerraformResource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.isTerraformResource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport"></a>

```typescript
import { securityTxt } from '@cdktn/provider-cloudflare'

securityTxt.SecurityTxt.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a SecurityTxt resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the SecurityTxt to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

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
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.acknowledgmentsInput">acknowledgmentsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.canonicalInput">canonicalInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.contactInput">contactInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.enabledInput">enabledInput</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.encryptionInput">encryptionInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.expiresInput">expiresInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.hiringInput">hiringInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.policyInput">policyInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.preferredLanguagesInput">preferredLanguagesInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.zoneIdInput">zoneIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.acknowledgments">acknowledgments</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.canonical">canonical</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.contact">contact</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.encryption">encryption</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.expires">expires</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.hiring">hiring</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.policy">policy</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.preferredLanguages">preferredLanguages</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.zoneId">zoneId</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `acknowledgmentsInput`<sup>Optional</sup> <a name="acknowledgmentsInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.acknowledgmentsInput"></a>

```typescript
public readonly acknowledgmentsInput: string[];
```

- *Type:* string[]

---

##### `canonicalInput`<sup>Optional</sup> <a name="canonicalInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.canonicalInput"></a>

```typescript
public readonly canonicalInput: string[];
```

- *Type:* string[]

---

##### `contactInput`<sup>Optional</sup> <a name="contactInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.contactInput"></a>

```typescript
public readonly contactInput: string[];
```

- *Type:* string[]

---

##### `enabledInput`<sup>Optional</sup> <a name="enabledInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.enabledInput"></a>

```typescript
public readonly enabledInput: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `encryptionInput`<sup>Optional</sup> <a name="encryptionInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.encryptionInput"></a>

```typescript
public readonly encryptionInput: string[];
```

- *Type:* string[]

---

##### `expiresInput`<sup>Optional</sup> <a name="expiresInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.expiresInput"></a>

```typescript
public readonly expiresInput: string;
```

- *Type:* string

---

##### `hiringInput`<sup>Optional</sup> <a name="hiringInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.hiringInput"></a>

```typescript
public readonly hiringInput: string[];
```

- *Type:* string[]

---

##### `policyInput`<sup>Optional</sup> <a name="policyInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.policyInput"></a>

```typescript
public readonly policyInput: string[];
```

- *Type:* string[]

---

##### `preferredLanguagesInput`<sup>Optional</sup> <a name="preferredLanguagesInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.preferredLanguagesInput"></a>

```typescript
public readonly preferredLanguagesInput: string;
```

- *Type:* string

---

##### `zoneIdInput`<sup>Optional</sup> <a name="zoneIdInput" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.zoneIdInput"></a>

```typescript
public readonly zoneIdInput: string;
```

- *Type:* string

---

##### `acknowledgments`<sup>Required</sup> <a name="acknowledgments" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.acknowledgments"></a>

```typescript
public readonly acknowledgments: string[];
```

- *Type:* string[]

---

##### `canonical`<sup>Required</sup> <a name="canonical" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.canonical"></a>

```typescript
public readonly canonical: string[];
```

- *Type:* string[]

---

##### `contact`<sup>Required</sup> <a name="contact" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.contact"></a>

```typescript
public readonly contact: string[];
```

- *Type:* string[]

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

---

##### `encryption`<sup>Required</sup> <a name="encryption" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.encryption"></a>

```typescript
public readonly encryption: string[];
```

- *Type:* string[]

---

##### `expires`<sup>Required</sup> <a name="expires" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.expires"></a>

```typescript
public readonly expires: string;
```

- *Type:* string

---

##### `hiring`<sup>Required</sup> <a name="hiring" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.hiring"></a>

```typescript
public readonly hiring: string[];
```

- *Type:* string[]

---

##### `policy`<sup>Required</sup> <a name="policy" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.policy"></a>

```typescript
public readonly policy: string[];
```

- *Type:* string[]

---

##### `preferredLanguages`<sup>Required</sup> <a name="preferredLanguages" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.preferredLanguages"></a>

```typescript
public readonly preferredLanguages: string;
```

- *Type:* string

---

##### `zoneId`<sup>Required</sup> <a name="zoneId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.zoneId"></a>

```typescript
public readonly zoneId: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxt.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### SecurityTxtConfig <a name="SecurityTxtConfig" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.Initializer"></a>

```typescript
import { securityTxt } from '@cdktn/provider-cloudflare'

const securityTxtConfig: securityTxt.SecurityTxtConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.contact">contact</a></code> | <code>string[]</code> | Methods that researchers should use for reporting vulnerabilities. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.enabled">enabled</a></code> | <code>boolean \| cdktn.IResolvable</code> | Whether or not to serve the security.txt file in this zone. If false, security.txt requests will pass through to the origin server. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.expires">expires</a></code> | <code>string</code> | RFC3339-formatted date and time string indicating the time that, after which, the contents of the security.txt file should be considered stale. It is recommended that this value is less than a year into the future. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.zoneId">zoneId</a></code> | <code>string</code> | Identifier. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.acknowledgments">acknowledgments</a></code> | <code>string[]</code> | Link(s) to a page where security researchers are recognised for their reports. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.canonical">canonical</a></code> | <code>string[]</code> | Canonical URI where the security.txt file is located. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.encryption">encryption</a></code> | <code>string[]</code> | URI(s) pointing to a location where an encryption key that researchers should use for encrypted communications can be retrieved. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.hiring">hiring</a></code> | <code>string[]</code> | Link(s) to any security-related job positions. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.policy">policy</a></code> | <code>string[]</code> | Link(s) to where a vulnerability disclosure policy is located. |
| <code><a href="#@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.preferredLanguages">preferredLanguages</a></code> | <code>string</code> | Comma-separated list of natural languages that are preferred when submitting security reports. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `contact`<sup>Required</sup> <a name="contact" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.contact"></a>

```typescript
public readonly contact: string[];
```

- *Type:* string[]

Methods that researchers should use for reporting vulnerabilities.

Can be a URI for an email address, phone number, or URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#contact | SecurityTxt#contact}

---

##### `enabled`<sup>Required</sup> <a name="enabled" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.enabled"></a>

```typescript
public readonly enabled: boolean | IResolvable;
```

- *Type:* boolean | cdktn.IResolvable

Whether or not to serve the security.txt file in this zone. If false, security.txt requests will pass through to the origin server.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#enabled | SecurityTxt#enabled}

---

##### `expires`<sup>Required</sup> <a name="expires" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.expires"></a>

```typescript
public readonly expires: string;
```

- *Type:* string

RFC3339-formatted date and time string indicating the time that, after which, the contents of the security.txt file should be considered stale. It is recommended that this value is less than a year into the future.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#expires | SecurityTxt#expires}

---

##### `zoneId`<sup>Required</sup> <a name="zoneId" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.zoneId"></a>

```typescript
public readonly zoneId: string;
```

- *Type:* string

Identifier.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#zone_id | SecurityTxt#zone_id}

---

##### `acknowledgments`<sup>Optional</sup> <a name="acknowledgments" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.acknowledgments"></a>

```typescript
public readonly acknowledgments: string[];
```

- *Type:* string[]

Link(s) to a page where security researchers are recognised for their reports.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#acknowledgments | SecurityTxt#acknowledgments}

---

##### `canonical`<sup>Optional</sup> <a name="canonical" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.canonical"></a>

```typescript
public readonly canonical: string[];
```

- *Type:* string[]

Canonical URI where the security.txt file is located.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#canonical | SecurityTxt#canonical}

---

##### `encryption`<sup>Optional</sup> <a name="encryption" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.encryption"></a>

```typescript
public readonly encryption: string[];
```

- *Type:* string[]

URI(s) pointing to a location where an encryption key that researchers should use for encrypted communications can be retrieved.

The key itself must not appear in this field.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#encryption | SecurityTxt#encryption}

---

##### `hiring`<sup>Optional</sup> <a name="hiring" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.hiring"></a>

```typescript
public readonly hiring: string[];
```

- *Type:* string[]

Link(s) to any security-related job positions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#hiring | SecurityTxt#hiring}

---

##### `policy`<sup>Optional</sup> <a name="policy" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.policy"></a>

```typescript
public readonly policy: string[];
```

- *Type:* string[]

Link(s) to where a vulnerability disclosure policy is located.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#policy | SecurityTxt#policy}

---

##### `preferredLanguages`<sup>Optional</sup> <a name="preferredLanguages" id="@cdktn/provider-cloudflare.securityTxt.SecurityTxtConfig.property.preferredLanguages"></a>

```typescript
public readonly preferredLanguages: string;
```

- *Type:* string

Comma-separated list of natural languages that are preferred when submitting security reports.

Language codes should be as defined in RFC5646.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#preferred_languages | SecurityTxt#preferred_languages}

---



