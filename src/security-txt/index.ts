/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface SecurityTxtConfig extends cdktn.TerraformMetaArguments {
  /**
  * Link(s) to a page where security researchers are recognised for their reports.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#acknowledgments SecurityTxt#acknowledgments}
  */
  readonly acknowledgments?: string[];
  /**
  * Canonical URI where the security.txt file is located.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#canonical SecurityTxt#canonical}
  */
  readonly canonical?: string[];
  /**
  * Methods that researchers should use for reporting vulnerabilities. Can be a URI for an email address, phone number, or URL.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#contact SecurityTxt#contact}
  */
  readonly contact: string[];
  /**
  * Whether or not to serve the security.txt file in this zone. If false, security.txt requests will pass through to the origin server.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#enabled SecurityTxt#enabled}
  */
  readonly enabled: boolean | cdktn.IResolvable;
  /**
  * URI(s) pointing to a location where an encryption key that researchers should use for encrypted communications can be retrieved. The key itself must not appear in this field.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#encryption SecurityTxt#encryption}
  */
  readonly encryption?: string[];
  /**
  * RFC3339-formatted date and time string indicating the time that, after which, the contents of the security.txt file should be considered stale. It is recommended that this value is less than a year into the future.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#expires SecurityTxt#expires}
  */
  readonly expires: string;
  /**
  * Link(s) to any security-related job positions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#hiring SecurityTxt#hiring}
  */
  readonly hiring?: string[];
  /**
  * Link(s) to where a vulnerability disclosure policy is located.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#policy SecurityTxt#policy}
  */
  readonly policy?: string[];
  /**
  * Comma-separated list of natural languages that are preferred when submitting security reports. Language codes should be as defined in RFC5646.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#preferred_languages SecurityTxt#preferred_languages}
  */
  readonly preferredLanguages?: string;
  /**
  * Identifier.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#zone_id SecurityTxt#zone_id}
  */
  readonly zoneId: string;
}

/**
* Represents a {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt cloudflare_security_txt}
*/
export class SecurityTxt extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "cloudflare_security_txt";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a SecurityTxt resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the SecurityTxt to import
  * @param importFromId The id of the existing SecurityTxt that should be imported. Refer to the {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the SecurityTxt to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "cloudflare_security_txt", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/security_txt cloudflare_security_txt} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options SecurityTxtConfig
  */
  public constructor(scope: Construct, id: string, config: SecurityTxtConfig) {
    super(scope, id, {
      terraformResourceType: 'cloudflare_security_txt',
      terraformGeneratorMetadata: {
        providerName: 'cloudflare',
        providerVersion: '5.30.0',
        providerVersionConstraint: '~> 5.0'
      },
      provider: config.provider,
      dependsOn: config.dependsOn,
      count: config.count,
      lifecycle: config.lifecycle,
      provisioners: config.provisioners,
      connection: config.connection,
      forEach: config.forEach
    });
    this._acknowledgments = config.acknowledgments;
    this._canonical = config.canonical;
    this._contact = config.contact;
    this._enabled = config.enabled;
    this._encryption = config.encryption;
    this._expires = config.expires;
    this._hiring = config.hiring;
    this._policy = config.policy;
    this._preferredLanguages = config.preferredLanguages;
    this._zoneId = config.zoneId;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // acknowledgments - computed: false, optional: true, required: false
  private _acknowledgments?: string[]; 
  public get acknowledgments() {
    return this.getListAttribute('acknowledgments');
  }
  public set acknowledgments(value: string[]) {
    this._acknowledgments = value;
  }
  public resetAcknowledgments() {
    this._acknowledgments = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get acknowledgmentsInput() {
    return this._acknowledgments;
  }

  // canonical - computed: false, optional: true, required: false
  private _canonical?: string[]; 
  public get canonical() {
    return this.getListAttribute('canonical');
  }
  public set canonical(value: string[]) {
    this._canonical = value;
  }
  public resetCanonical() {
    this._canonical = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get canonicalInput() {
    return this._canonical;
  }

  // contact - computed: false, optional: false, required: true
  private _contact?: string[]; 
  public get contact() {
    return this.getListAttribute('contact');
  }
  public set contact(value: string[]) {
    this._contact = value;
  }
  // Temporarily expose input value. Use with caution.
  public get contactInput() {
    return this._contact;
  }

  // enabled - computed: false, optional: false, required: true
  private _enabled?: boolean | cdktn.IResolvable; 
  public get enabled() {
    return this.getBooleanAttribute('enabled');
  }
  public set enabled(value: boolean | cdktn.IResolvable) {
    this._enabled = value;
  }
  // Temporarily expose input value. Use with caution.
  public get enabledInput() {
    return this._enabled;
  }

  // encryption - computed: false, optional: true, required: false
  private _encryption?: string[]; 
  public get encryption() {
    return this.getListAttribute('encryption');
  }
  public set encryption(value: string[]) {
    this._encryption = value;
  }
  public resetEncryption() {
    this._encryption = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get encryptionInput() {
    return this._encryption;
  }

  // expires - computed: false, optional: false, required: true
  private _expires?: string; 
  public get expires() {
    return this.getStringAttribute('expires');
  }
  public set expires(value: string) {
    this._expires = value;
  }
  // Temporarily expose input value. Use with caution.
  public get expiresInput() {
    return this._expires;
  }

  // hiring - computed: false, optional: true, required: false
  private _hiring?: string[]; 
  public get hiring() {
    return this.getListAttribute('hiring');
  }
  public set hiring(value: string[]) {
    this._hiring = value;
  }
  public resetHiring() {
    this._hiring = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hiringInput() {
    return this._hiring;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // policy - computed: false, optional: true, required: false
  private _policy?: string[]; 
  public get policy() {
    return this.getListAttribute('policy');
  }
  public set policy(value: string[]) {
    this._policy = value;
  }
  public resetPolicy() {
    this._policy = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get policyInput() {
    return this._policy;
  }

  // preferred_languages - computed: true, optional: true, required: false
  private _preferredLanguages?: string; 
  public get preferredLanguages() {
    return this.getStringAttribute('preferred_languages');
  }
  public set preferredLanguages(value: string) {
    this._preferredLanguages = value;
  }
  public resetPreferredLanguages() {
    this._preferredLanguages = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get preferredLanguagesInput() {
    return this._preferredLanguages;
  }

  // zone_id - computed: false, optional: false, required: true
  private _zoneId?: string; 
  public get zoneId() {
    return this.getStringAttribute('zone_id');
  }
  public set zoneId(value: string) {
    this._zoneId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get zoneIdInput() {
    return this._zoneId;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      acknowledgments: cdktn.listMapper(cdktn.stringToTerraform, false)(this._acknowledgments),
      canonical: cdktn.listMapper(cdktn.stringToTerraform, false)(this._canonical),
      contact: cdktn.listMapper(cdktn.stringToTerraform, false)(this._contact),
      enabled: cdktn.booleanToTerraform(this._enabled),
      encryption: cdktn.listMapper(cdktn.stringToTerraform, false)(this._encryption),
      expires: cdktn.stringToTerraform(this._expires),
      hiring: cdktn.listMapper(cdktn.stringToTerraform, false)(this._hiring),
      policy: cdktn.listMapper(cdktn.stringToTerraform, false)(this._policy),
      preferred_languages: cdktn.stringToTerraform(this._preferredLanguages),
      zone_id: cdktn.stringToTerraform(this._zoneId),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      acknowledgments: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._acknowledgments),
        isBlock: false,
        type: "list",
        storageClassType: "stringList",
      },
      canonical: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._canonical),
        isBlock: false,
        type: "list",
        storageClassType: "stringList",
      },
      contact: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._contact),
        isBlock: false,
        type: "list",
        storageClassType: "stringList",
      },
      enabled: {
        value: cdktn.booleanToHclTerraform(this._enabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      encryption: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._encryption),
        isBlock: false,
        type: "list",
        storageClassType: "stringList",
      },
      expires: {
        value: cdktn.stringToHclTerraform(this._expires),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      hiring: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._hiring),
        isBlock: false,
        type: "list",
        storageClassType: "stringList",
      },
      policy: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._policy),
        isBlock: false,
        type: "list",
        storageClassType: "stringList",
      },
      preferred_languages: {
        value: cdktn.stringToHclTerraform(this._preferredLanguages),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      zone_id: {
        value: cdktn.stringToHclTerraform(this._zoneId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
