# `dataCloudflareZeroTrustGatewayDnsDestinationIpsList` Submodule <a name="`dataCloudflareZeroTrustGatewayDnsDestinationIpsList` Submodule" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataCloudflareZeroTrustGatewayDnsDestinationIpsList <a name="DataCloudflareZeroTrustGatewayDnsDestinationIpsList" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/data-sources/zero_trust_gateway_dns_destination_ips_list | cloudflare_zero_trust_gateway_dns_destination_ips_list}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.Initializer"></a>

```typescript
import { dataCloudflareZeroTrustGatewayDnsDestinationIpsList } from '@cdktn/provider-cloudflare'

new dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList(scope: Construct, id: string, config: DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig">DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig">DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.resetMaxItems">resetMaxItems</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `resetMaxItems` <a name="resetMaxItems" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.resetMaxItems"></a>

```typescript
public resetMaxItems(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataCloudflareZeroTrustGatewayDnsDestinationIpsList resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.isConstruct"></a>

```typescript
import { dataCloudflareZeroTrustGatewayDnsDestinationIpsList } from '@cdktn/provider-cloudflare'

dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.isTerraformElement"></a>

```typescript
import { dataCloudflareZeroTrustGatewayDnsDestinationIpsList } from '@cdktn/provider-cloudflare'

dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.isTerraformDataSource"></a>

```typescript
import { dataCloudflareZeroTrustGatewayDnsDestinationIpsList } from '@cdktn/provider-cloudflare'

dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.generateConfigForImport"></a>

```typescript
import { dataCloudflareZeroTrustGatewayDnsDestinationIpsList } from '@cdktn/provider-cloudflare'

dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataCloudflareZeroTrustGatewayDnsDestinationIpsList resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataCloudflareZeroTrustGatewayDnsDestinationIpsList to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataCloudflareZeroTrustGatewayDnsDestinationIpsList that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/data-sources/zero_trust_gateway_dns_destination_ips_list#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataCloudflareZeroTrustGatewayDnsDestinationIpsList to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.result">result</a></code> | <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList">DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.accountIdInput">accountIdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.maxItemsInput">maxItemsInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.accountId">accountId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.maxItems">maxItems</a></code> | <code>number</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `result`<sup>Required</sup> <a name="result" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.result"></a>

```typescript
public readonly result: DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList;
```

- *Type:* <a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList">DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList</a>

---

##### `accountIdInput`<sup>Optional</sup> <a name="accountIdInput" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.accountIdInput"></a>

```typescript
public readonly accountIdInput: string;
```

- *Type:* string

---

##### `maxItemsInput`<sup>Optional</sup> <a name="maxItemsInput" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.maxItemsInput"></a>

```typescript
public readonly maxItemsInput: number;
```

- *Type:* number

---

##### `accountId`<sup>Required</sup> <a name="accountId" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.accountId"></a>

```typescript
public readonly accountId: string;
```

- *Type:* string

---

##### `maxItems`<sup>Required</sup> <a name="maxItems" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.maxItems"></a>

```typescript
public readonly maxItems: number;
```

- *Type:* number

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig <a name="DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.Initializer"></a>

```typescript
import { dataCloudflareZeroTrustGatewayDnsDestinationIpsList } from '@cdktn/provider-cloudflare'

const dataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig: dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.accountId">accountId</a></code> | <code>string</code> | Specify the Cloudflare account identifier. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.maxItems">maxItems</a></code> | <code>number</code> | Max items to fetch, default: 1000. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `accountId`<sup>Required</sup> <a name="accountId" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.accountId"></a>

```typescript
public readonly accountId: string;
```

- *Type:* string

Specify the Cloudflare account identifier.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/data-sources/zero_trust_gateway_dns_destination_ips_list#account_id | DataCloudflareZeroTrustGatewayDnsDestinationIpsList#account_id}

---

##### `maxItems`<sup>Optional</sup> <a name="maxItems" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.maxItems"></a>

```typescript
public readonly maxItems: number;
```

- *Type:* number

Max items to fetch, default: 1000.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/data-sources/zero_trust_gateway_dns_destination_ips_list#max_items | DataCloudflareZeroTrustGatewayDnsDestinationIpsList#max_items}

---

### DataCloudflareZeroTrustGatewayDnsDestinationIpsListResult <a name="DataCloudflareZeroTrustGatewayDnsDestinationIpsListResult" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResult"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResult.Initializer"></a>

```typescript
import { dataCloudflareZeroTrustGatewayDnsDestinationIpsList } from '@cdktn/provider-cloudflare'

const dataCloudflareZeroTrustGatewayDnsDestinationIpsListResult: dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResult = { ... }
```


## Classes <a name="Classes" id="Classes"></a>

### DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList <a name="DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.Initializer"></a>

```typescript
import { dataCloudflareZeroTrustGatewayDnsDestinationIpsList } from '@cdktn/provider-cloudflare'

new dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList(terraformResource: IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.Initializer.parameter.wrapsSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.allWithMapKey">allWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.toString">toString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.get">get</a></code> | *No description.* |

---

##### `allWithMapKey` <a name="allWithMapKey" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.allWithMapKey"></a>

```typescript
public allWithMapKey(mapKeyAttributeName: string): DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* string

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `resolve` <a name="resolve" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.get"></a>

```typescript
public get(index: number): DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.get.parameter.index"></a>

- *Type:* number

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---


### DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference <a name="DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.Initializer"></a>

```typescript
import { dataCloudflareZeroTrustGatewayDnsDestinationIpsList } from '@cdktn/provider-cloudflare'

new dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference(terraformResource: IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>number</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>boolean</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* number

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* boolean

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.computeFqn">computeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.toString">toString</a></code> | Return a string representation of this resolvable object. |

---

##### `computeFqn` <a name="computeFqn" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.computeFqn"></a>

```typescript
public computeFqn(): string
```

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(property: string): IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* string

---

##### `resolve` <a name="resolve" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.resolve"></a>

```typescript
public resolve(_context: IResolveContext): any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `toString` <a name="toString" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.toString"></a>

```typescript
public toString(): string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.creationStack">creationStack</a></code> | <code>string[]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.backupIp">backupIp</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.pairType">pairType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.primaryIp">primaryIp</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.internalValue">internalValue</a></code> | <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResult">DataCloudflareZeroTrustGatewayDnsDestinationIpsListResult</a></code> | *No description.* |

---

##### `creationStack`<sup>Required</sup> <a name="creationStack" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.creationStack"></a>

```typescript
public readonly creationStack: string[];
```

- *Type:* string[]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `backupIp`<sup>Required</sup> <a name="backupIp" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.backupIp"></a>

```typescript
public readonly backupIp: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `pairType`<sup>Required</sup> <a name="pairType" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.pairType"></a>

```typescript
public readonly pairType: string;
```

- *Type:* string

---

##### `primaryIp`<sup>Required</sup> <a name="primaryIp" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.primaryIp"></a>

```typescript
public readonly primaryIp: string;
```

- *Type:* string

---

##### `internalValue`<sup>Optional</sup> <a name="internalValue" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.internalValue"></a>

```typescript
public readonly internalValue: DataCloudflareZeroTrustGatewayDnsDestinationIpsListResult;
```

- *Type:* <a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResult">DataCloudflareZeroTrustGatewayDnsDestinationIpsListResult</a>

---



