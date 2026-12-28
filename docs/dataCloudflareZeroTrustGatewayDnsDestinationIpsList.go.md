# `dataCloudflareZeroTrustGatewayDnsDestinationIpsList` Submodule <a name="`dataCloudflareZeroTrustGatewayDnsDestinationIpsList` Submodule" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataCloudflareZeroTrustGatewayDnsDestinationIpsList <a name="DataCloudflareZeroTrustGatewayDnsDestinationIpsList" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/data-sources/zero_trust_gateway_dns_destination_ips_list | cloudflare_zero_trust_gateway_dns_destination_ips_list}.

#### Initializers <a name="Initializers" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cloudflare-go/cloudflare/v17/datacloudflarezerotrustgatewaydnsdestinationipslist"

datacloudflarezerotrustgatewaydnsdestinationipslist.NewDataCloudflareZeroTrustGatewayDnsDestinationIpsList(scope Construct, id *string, config DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig) DataCloudflareZeroTrustGatewayDnsDestinationIpsList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig">DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig">DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.toHclTerraform">ToHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.instanceFqn">InstanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.resetMaxItems">ResetMaxItems</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `ResetMaxItems` <a name="ResetMaxItems" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.resetMaxItems"></a>

```go
func ResetMaxItems()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.isTerraformDataSource">IsTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a DataCloudflareZeroTrustGatewayDnsDestinationIpsList resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cloudflare-go/cloudflare/v17/datacloudflarezerotrustgatewaydnsdestinationipslist"

datacloudflarezerotrustgatewaydnsdestinationipslist.DataCloudflareZeroTrustGatewayDnsDestinationIpsList_IsConstruct(x interface{}) *bool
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

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cloudflare-go/cloudflare/v17/datacloudflarezerotrustgatewaydnsdestinationipslist"

datacloudflarezerotrustgatewaydnsdestinationipslist.DataCloudflareZeroTrustGatewayDnsDestinationIpsList_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.isTerraformDataSource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cloudflare-go/cloudflare/v17/datacloudflarezerotrustgatewaydnsdestinationipslist"

datacloudflarezerotrustgatewaydnsdestinationipslist.DataCloudflareZeroTrustGatewayDnsDestinationIpsList_IsTerraformDataSource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.isTerraformDataSource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cloudflare-go/cloudflare/v17/datacloudflarezerotrustgatewaydnsdestinationipslist"

datacloudflarezerotrustgatewaydnsdestinationipslist.DataCloudflareZeroTrustGatewayDnsDestinationIpsList_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a DataCloudflareZeroTrustGatewayDnsDestinationIpsList resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the DataCloudflareZeroTrustGatewayDnsDestinationIpsList to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing DataCloudflareZeroTrustGatewayDnsDestinationIpsList that should be imported.

Refer to the {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/data-sources/zero_trust_gateway_dns_destination_ips_list#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the DataCloudflareZeroTrustGatewayDnsDestinationIpsList to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.result">Result</a></code> | <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList">DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.accountIdInput">AccountIdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.maxItemsInput">MaxItemsInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.accountId">AccountId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.maxItems">MaxItems</a></code> | <code>*f64</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Result`<sup>Required</sup> <a name="Result" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.result"></a>

```go
func Result() DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList
```

- *Type:* <a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList">DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList</a>

---

##### `AccountIdInput`<sup>Optional</sup> <a name="AccountIdInput" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.accountIdInput"></a>

```go
func AccountIdInput() *string
```

- *Type:* *string

---

##### `MaxItemsInput`<sup>Optional</sup> <a name="MaxItemsInput" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.maxItemsInput"></a>

```go
func MaxItemsInput() *f64
```

- *Type:* *f64

---

##### `AccountId`<sup>Required</sup> <a name="AccountId" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.accountId"></a>

```go
func AccountId() *string
```

- *Type:* *string

---

##### `MaxItems`<sup>Required</sup> <a name="MaxItems" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.maxItems"></a>

```go
func MaxItems() *f64
```

- *Type:* *f64

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsList.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig <a name="DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cloudflare-go/cloudflare/v17/datacloudflarezerotrustgatewaydnsdestinationipslist"

&datacloudflarezerotrustgatewaydnsdestinationipslist.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	AccountId: *string,
	MaxItems: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.accountId">AccountId</a></code> | <code>*string</code> | Specify the Cloudflare account identifier. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.maxItems">MaxItems</a></code> | <code>*f64</code> | Max items to fetch, default: 1000. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `AccountId`<sup>Required</sup> <a name="AccountId" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.accountId"></a>

```go
AccountId *string
```

- *Type:* *string

Specify the Cloudflare account identifier.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/data-sources/zero_trust_gateway_dns_destination_ips_list#account_id | DataCloudflareZeroTrustGatewayDnsDestinationIpsList#account_id}

---

##### `MaxItems`<sup>Optional</sup> <a name="MaxItems" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListConfig.property.maxItems"></a>

```go
MaxItems *f64
```

- *Type:* *f64

Max items to fetch, default: 1000.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/data-sources/zero_trust_gateway_dns_destination_ips_list#max_items | DataCloudflareZeroTrustGatewayDnsDestinationIpsList#max_items}

---

### DataCloudflareZeroTrustGatewayDnsDestinationIpsListResult <a name="DataCloudflareZeroTrustGatewayDnsDestinationIpsListResult" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResult"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResult.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cloudflare-go/cloudflare/v17/datacloudflarezerotrustgatewaydnsdestinationipslist"

&datacloudflarezerotrustgatewaydnsdestinationipslist.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResult {

}
```


## Classes <a name="Classes" id="Classes"></a>

### DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList <a name="DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cloudflare-go/cloudflare/v17/datacloudflarezerotrustgatewaydnsdestinationipslist"

datacloudflarezerotrustgatewaydnsdestinationipslist.NewDataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.get"></a>

```go
func Get(index *f64) DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---


### DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference <a name="DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-cloudflare-go/cloudflare/v17/datacloudflarezerotrustgatewaydnsdestinationipslist"

datacloudflarezerotrustgatewaydnsdestinationipslist.NewDataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.backupIp">BackupIp</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.pairType">PairType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.primaryIp">PrimaryIp</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResult">DataCloudflareZeroTrustGatewayDnsDestinationIpsListResult</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `BackupIp`<sup>Required</sup> <a name="BackupIp" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.backupIp"></a>

```go
func BackupIp() *string
```

- *Type:* *string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `PairType`<sup>Required</sup> <a name="PairType" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.pairType"></a>

```go
func PairType() *string
```

- *Type:* *string

---

##### `PrimaryIp`<sup>Required</sup> <a name="PrimaryIp" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.primaryIp"></a>

```go
func PrimaryIp() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResultOutputReference.property.internalValue"></a>

```go
func InternalValue() DataCloudflareZeroTrustGatewayDnsDestinationIpsListResult
```

- *Type:* <a href="#@cdktn/provider-cloudflare.dataCloudflareZeroTrustGatewayDnsDestinationIpsList.DataCloudflareZeroTrustGatewayDnsDestinationIpsListResult">DataCloudflareZeroTrustGatewayDnsDestinationIpsListResult</a>

---



