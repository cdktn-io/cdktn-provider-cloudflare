/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface WorkersScriptConfig extends cdktn.TerraformMetaArguments {
  /**
  * Identifier.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#account_id WorkersScript#account_id}
  */
  readonly accountId: string;
  /**
  * Annotations for the version created by this upload.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#annotations WorkersScript#annotations}
  */
  readonly annotations?: WorkersScriptAnnotations;
  /**
  * Configuration for assets within a Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#assets WorkersScript#assets}
  */
  readonly assets?: WorkersScriptAssets;
  /**
  * List of bindings attached to a Worker. You can find more about bindings on our docs: https://developers.cloudflare.com/workers/configuration/multipart-upload-metadata/#bindings.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#bindings WorkersScript#bindings}
  */
  readonly bindings?: WorkersScriptBindings[] | cdktn.IResolvable;
  /**
  * When set to "strict", the upload will fail with error 10057 if any `inherit` type bindings cannot be resolved against the latest uploaded version of the Worker, which may not be the deployed version. Without this, unresolvable inherit bindings are silently dropped.
  * Available values: "strict".
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#bindings_inherit WorkersScript#bindings_inherit}
  */
  readonly bindingsInherit?: string;
  /**
  * Name of the uploaded file that contains the script (e.g. the file adding a listener to the `fetch` event). Indicates a `service worker syntax` Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#body_part WorkersScript#body_part}
  */
  readonly bodyPart?: string;
  /**
  * Global CacheW configuration for the Worker. When caching is on,
  * the platform provisions a `cloudflare.app` zone for the Worker.
  * A `type: worker` entry in the `exports` map can override this
  * value for a single entrypoint.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#cache_options WorkersScript#cache_options}
  */
  readonly cacheOptions?: WorkersScriptCacheOptions;
  /**
  * Choose whether to apply Durable Object code updates immediately or defer them. When omitted, the default strategy applies.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#code_update_strategy WorkersScript#code_update_strategy}
  */
  readonly codeUpdateStrategy?: WorkersScriptCodeUpdateStrategy;
  /**
  * Date indicating targeted support in the Workers runtime. Backwards incompatible fixes to the runtime following this date will not affect this Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#compatibility_date WorkersScript#compatibility_date}
  */
  readonly compatibilityDate?: string;
  /**
  * Flags that enable or disable certain features in the Workers runtime. Used to enable upcoming features or opt in or out of specific changes not included in a `compatibility_date`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#compatibility_flags WorkersScript#compatibility_flags}
  */
  readonly compatibilityFlags?: string[];
  /**
  * Module or Service Worker contents of the Worker. Conflicts with `content_file`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#content WorkersScript#content}
  */
  readonly content?: string;
  /**
  * Path to a file containing the Module or Service Worker contents of the Worker. Conflicts with `content`. Must be paired with `content_sha256`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#content_file WorkersScript#content_file}
  */
  readonly contentFile?: string;
  /**
  * SHA-256 hash of the Worker contents. Used to trigger updates when source code changes. Must be provided when `content_file` is specified.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#content_sha256 WorkersScript#content_sha256}
  */
  readonly contentSha256?: string;
  /**
  * Content-Type of the Worker. Required if uploading a non-JavaScript Worker (e.g. "text/x-python").
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#content_type WorkersScript#content_type}
  */
  readonly contentType?: string;
  /**
  * Per-entrypoint export configuration. Keys are the export names; values describe the entrypoint's kind and per-entrypoint cache behavior.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#exports WorkersScript#exports}
  */
  readonly exports?: { [key: string]: WorkersScriptExports } | cdktn.IResolvable;
  /**
  * Additional modules and data files to include in the multipart Worker upload. Map keys are multipart part names referenced by binding `part` values and module imports.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#files WorkersScript#files}
  */
  readonly files?: { [key: string]: WorkersScriptFiles } | cdktn.IResolvable;
  /**
  * If true, delete the Worker even when other Workers still reference it. Service bindings in those Workers may be left broken. Durable Object namespaces implemented by the deleted Worker are deleted even if other Workers reference them.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#force WorkersScript#force}
  */
  readonly force?: boolean | cdktn.IResolvable;
  /**
  * Retain assets which exist for a previously uploaded Worker version; used in lieu of providing a completion token. An explicit `assets` upload takes precedence over `keep_assets`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#keep_assets WorkersScript#keep_assets}
  */
  readonly keepAssets?: boolean | cdktn.IResolvable;
  /**
  * List of binding types to keep from previous_upload.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#keep_bindings WorkersScript#keep_bindings}
  */
  readonly keepBindings?: string[];
  /**
  * Limits to apply for this Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#limits WorkersScript#limits}
  */
  readonly limits?: WorkersScriptLimits;
  /**
  * Whether Logpush is turned on for the Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#logpush WorkersScript#logpush}
  */
  readonly logpush?: boolean | cdktn.IResolvable;
  /**
  * Name of the uploaded file that contains the main module (e.g. the file exporting a `fetch` handler). Indicates a `module syntax` Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#main_module WorkersScript#main_module}
  */
  readonly mainModule?: string;
  /**
  * Migrations to apply for Durable Objects associated with this Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#migrations WorkersScript#migrations}
  */
  readonly migrations?: WorkersScriptMigrations;
  /**
  * Observability settings for the Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#observability WorkersScript#observability}
  */
  readonly observability?: WorkersScriptObservability;
  /**
  * The list of npm packages that were installed and used when this Worker was built.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#package_dependencies WorkersScript#package_dependencies}
  */
  readonly packageDependencies?: WorkersScriptPackageDependencies[] | cdktn.IResolvable;
  /**
  * Configuration for [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement). Specify mode='smart' for Smart Placement, or mode='targeted' with one target for targeted placement. The top-level region, hostname and host are not supported.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#placement WorkersScript#placement}
  */
  readonly placement?: WorkersScriptPlacement;
  /**
  * Name of the script, used in URLs and route configuration.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#script_name WorkersScript#script_name}
  */
  readonly scriptName: string;
  /**
  * List of Workers that will consume logs from the attached Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#tail_consumers WorkersScript#tail_consumers}
  */
  readonly tailConsumers?: WorkersScriptTailConsumers[] | cdktn.IResolvable;
  /**
  * Usage model for the Worker invocations.
  * Available values: "standard", "bundled", "unbound".
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#usage_model WorkersScript#usage_model}
  */
  readonly usageModel?: string;
}
export interface WorkersScriptAnnotations {
  /**
  * Human-readable message about the version. Truncated to 1000 bytes if longer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#workers_message WorkersScript#workers_message}
  */
  readonly workersMessage?: string;
  /**
  * User-provided identifier for the version. Maximum 100 bytes.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#workers_tag WorkersScript#workers_tag}
  */
  readonly workersTag?: string;
}

export function workersScriptAnnotationsToTerraform(struct?: WorkersScriptAnnotations | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    workers_message: cdktn.stringToTerraform(struct!.workersMessage),
    workers_tag: cdktn.stringToTerraform(struct!.workersTag),
  }
}


export function workersScriptAnnotationsToHclTerraform(struct?: WorkersScriptAnnotations | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    workers_message: {
      value: cdktn.stringToHclTerraform(struct!.workersMessage),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    workers_tag: {
      value: cdktn.stringToHclTerraform(struct!.workersTag),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptAnnotationsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): WorkersScriptAnnotations | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._workersMessage !== undefined) {
      hasAnyValues = true;
      internalValueResult.workersMessage = this._workersMessage;
    }
    if (this._workersTag !== undefined) {
      hasAnyValues = true;
      internalValueResult.workersTag = this._workersTag;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptAnnotations | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._workersMessage = undefined;
      this._workersTag = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._workersMessage = value.workersMessage;
      this._workersTag = value.workersTag;
    }
  }

  // workers_message - computed: true, optional: true, required: false
  private _workersMessage?: string; 
  public get workersMessage() {
    return this.getStringAttribute('workers_message');
  }
  public set workersMessage(value: string) {
    this._workersMessage = value;
  }
  public resetWorkersMessage() {
    this._workersMessage = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get workersMessageInput() {
    return this._workersMessage;
  }

  // workers_tag - computed: true, optional: true, required: false
  private _workersTag?: string; 
  public get workersTag() {
    return this.getStringAttribute('workers_tag');
  }
  public set workersTag(value: string) {
    this._workersTag = value;
  }
  public resetWorkersTag() {
    this._workersTag = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get workersTagInput() {
    return this._workersTag;
  }

  // workers_triggered_by - computed: true, optional: false, required: false
  public get workersTriggeredBy() {
    return this.getStringAttribute('workers_triggered_by');
  }
}
export interface WorkersScriptAssetsConfig {
  /**
  * The public URL path prefix under which assets are served. A null request value resets it to `/`; responses represent the root as `/`. All versions in a gradual deployment must use the same canonical value. To change it, first deploy the version containing the change at 100%.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#base_path WorkersScript#base_path}
  */
  readonly basePath?: string;
  /**
  * The contents of a _headers file (used to attach custom headers on asset responses).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#headers WorkersScript#headers}
  */
  readonly headers?: string;
  /**
  * Determines the redirects and rewrites of requests for HTML content.
  * Available values: "auto-trailing-slash", "force-trailing-slash", "drop-trailing-slash", "none".
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#html_handling WorkersScript#html_handling}
  */
  readonly htmlHandling?: string;
  /**
  * Determines the response when a request does not match a static asset, and there is no Worker script.
  * Available values: "none", "404-page", "single-page-application".
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#not_found_handling WorkersScript#not_found_handling}
  */
  readonly notFoundHandling?: string;
  /**
  * The contents of a _redirects file (used to apply redirects or proxy paths ahead of asset serving).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#redirects WorkersScript#redirects}
  */
  readonly redirects?: string;
  /**
  * When a boolean true, requests will always invoke the Worker script. Otherwise, attempt to serve an asset matching the request, falling back to the Worker script. When a list of strings, contains path rules to control routing to either the Worker or assets. Glob (*) and negative (!) rules are supported. Rules must start with either '/' or '!/'. At least one non-negative rule must be provided, and negative rules have higher precedence than non-negative rules.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#run_worker_first WorkersScript#run_worker_first}
  */
  readonly runWorkerFirst?: { [key: string]: any };
  /**
  * When true and the incoming request matches an asset, that will be served instead of invoking the Worker script. When false, requests will always invoke the Worker script.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#serve_directly WorkersScript#serve_directly}
  */
  readonly serveDirectly?: boolean | cdktn.IResolvable;
}

export function workersScriptAssetsConfigToTerraform(struct?: WorkersScriptAssetsConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    base_path: cdktn.stringToTerraform(struct!.basePath),
    headers: cdktn.stringToTerraform(struct!.headers),
    html_handling: cdktn.stringToTerraform(struct!.htmlHandling),
    not_found_handling: cdktn.stringToTerraform(struct!.notFoundHandling),
    redirects: cdktn.stringToTerraform(struct!.redirects),
    run_worker_first: cdktn.hashMapper(cdktn.anyToTerraform)(struct!.runWorkerFirst),
    serve_directly: cdktn.booleanToTerraform(struct!.serveDirectly),
  }
}


export function workersScriptAssetsConfigToHclTerraform(struct?: WorkersScriptAssetsConfig | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    base_path: {
      value: cdktn.stringToHclTerraform(struct!.basePath),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    headers: {
      value: cdktn.stringToHclTerraform(struct!.headers),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    html_handling: {
      value: cdktn.stringToHclTerraform(struct!.htmlHandling),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    not_found_handling: {
      value: cdktn.stringToHclTerraform(struct!.notFoundHandling),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    redirects: {
      value: cdktn.stringToHclTerraform(struct!.redirects),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    run_worker_first: {
      value: cdktn.hashMapperHcl(cdktn.anyToHclTerraform)(struct!.runWorkerFirst),
      isBlock: false,
      type: "map",
      storageClassType: "anyMap",
    },
    serve_directly: {
      value: cdktn.booleanToHclTerraform(struct!.serveDirectly),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptAssetsConfigOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): WorkersScriptAssetsConfig | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._basePath !== undefined) {
      hasAnyValues = true;
      internalValueResult.basePath = this._basePath;
    }
    if (this._headers !== undefined) {
      hasAnyValues = true;
      internalValueResult.headers = this._headers;
    }
    if (this._htmlHandling !== undefined) {
      hasAnyValues = true;
      internalValueResult.htmlHandling = this._htmlHandling;
    }
    if (this._notFoundHandling !== undefined) {
      hasAnyValues = true;
      internalValueResult.notFoundHandling = this._notFoundHandling;
    }
    if (this._redirects !== undefined) {
      hasAnyValues = true;
      internalValueResult.redirects = this._redirects;
    }
    if (this._runWorkerFirst !== undefined) {
      hasAnyValues = true;
      internalValueResult.runWorkerFirst = this._runWorkerFirst;
    }
    if (this._serveDirectly !== undefined) {
      hasAnyValues = true;
      internalValueResult.serveDirectly = this._serveDirectly;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptAssetsConfig | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._basePath = undefined;
      this._headers = undefined;
      this._htmlHandling = undefined;
      this._notFoundHandling = undefined;
      this._redirects = undefined;
      this._runWorkerFirst = undefined;
      this._serveDirectly = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._basePath = value.basePath;
      this._headers = value.headers;
      this._htmlHandling = value.htmlHandling;
      this._notFoundHandling = value.notFoundHandling;
      this._redirects = value.redirects;
      this._runWorkerFirst = value.runWorkerFirst;
      this._serveDirectly = value.serveDirectly;
    }
  }

  // base_path - computed: true, optional: true, required: false
  private _basePath?: string; 
  public get basePath() {
    return this.getStringAttribute('base_path');
  }
  public set basePath(value: string) {
    this._basePath = value;
  }
  public resetBasePath() {
    this._basePath = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get basePathInput() {
    return this._basePath;
  }

  // headers - computed: false, optional: true, required: false
  private _headers?: string; 
  public get headers() {
    return this.getStringAttribute('headers');
  }
  public set headers(value: string) {
    this._headers = value;
  }
  public resetHeaders() {
    this._headers = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get headersInput() {
    return this._headers;
  }

  // html_handling - computed: false, optional: true, required: false
  private _htmlHandling?: string; 
  public get htmlHandling() {
    return this.getStringAttribute('html_handling');
  }
  public set htmlHandling(value: string) {
    this._htmlHandling = value;
  }
  public resetHtmlHandling() {
    this._htmlHandling = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get htmlHandlingInput() {
    return this._htmlHandling;
  }

  // not_found_handling - computed: false, optional: true, required: false
  private _notFoundHandling?: string; 
  public get notFoundHandling() {
    return this.getStringAttribute('not_found_handling');
  }
  public set notFoundHandling(value: string) {
    this._notFoundHandling = value;
  }
  public resetNotFoundHandling() {
    this._notFoundHandling = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get notFoundHandlingInput() {
    return this._notFoundHandling;
  }

  // redirects - computed: false, optional: true, required: false
  private _redirects?: string; 
  public get redirects() {
    return this.getStringAttribute('redirects');
  }
  public set redirects(value: string) {
    this._redirects = value;
  }
  public resetRedirects() {
    this._redirects = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get redirectsInput() {
    return this._redirects;
  }

  // run_worker_first - computed: false, optional: true, required: false
  private _runWorkerFirst?: { [key: string]: any }; 
  public get runWorkerFirst() {
    return this.getAnyMapAttribute('run_worker_first');
  }
  public set runWorkerFirst(value: { [key: string]: any }) {
    this._runWorkerFirst = value;
  }
  public resetRunWorkerFirst() {
    this._runWorkerFirst = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get runWorkerFirstInput() {
    return this._runWorkerFirst;
  }

  // serve_directly - computed: false, optional: true, required: false
  private _serveDirectly?: boolean | cdktn.IResolvable; 
  public get serveDirectly() {
    return this.getBooleanAttribute('serve_directly');
  }
  public set serveDirectly(value: boolean | cdktn.IResolvable) {
    this._serveDirectly = value;
  }
  public resetServeDirectly() {
    this._serveDirectly = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get serveDirectlyInput() {
    return this._serveDirectly;
  }
}
export interface WorkersScriptAssets {
  /**
  * Configuration for assets within a Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#config WorkersScript#config}
  */
  readonly config?: WorkersScriptAssetsConfig;
  /**
  * Path to the directory containing asset files to upload.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#directory WorkersScript#directory}
  */
  readonly directory?: string;
  /**
  * Token provided upon successful upload of all files from a registered manifest.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#jwt WorkersScript#jwt}
  */
  readonly jwt?: string;
}

export function workersScriptAssetsToTerraform(struct?: WorkersScriptAssets | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    config: workersScriptAssetsConfigToTerraform(struct!.config),
    directory: cdktn.stringToTerraform(struct!.directory),
    jwt: cdktn.stringToTerraform(struct!.jwt),
  }
}


export function workersScriptAssetsToHclTerraform(struct?: WorkersScriptAssets | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    config: {
      value: workersScriptAssetsConfigToHclTerraform(struct!.config),
      isBlock: true,
      type: "struct",
      storageClassType: "WorkersScriptAssetsConfig",
    },
    directory: {
      value: cdktn.stringToHclTerraform(struct!.directory),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    jwt: {
      value: cdktn.stringToHclTerraform(struct!.jwt),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptAssetsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): WorkersScriptAssets | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._config?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.config = this._config?.internalValue;
    }
    if (this._directory !== undefined) {
      hasAnyValues = true;
      internalValueResult.directory = this._directory;
    }
    if (this._jwt !== undefined) {
      hasAnyValues = true;
      internalValueResult.jwt = this._jwt;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptAssets | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._config.internalValue = undefined;
      this._directory = undefined;
      this._jwt = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._config.internalValue = value.config;
      this._directory = value.directory;
      this._jwt = value.jwt;
    }
  }

  // asset_manifest_sha256 - computed: true, optional: false, required: false
  public get assetManifestSha256() {
    return this.getStringAttribute('asset_manifest_sha256');
  }

  // config - computed: false, optional: true, required: false
  private _config = new WorkersScriptAssetsConfigOutputReference(this, "config");
  public get config() {
    return this._config;
  }
  public putConfig(value: WorkersScriptAssetsConfig) {
    this._config.internalValue = value;
  }
  public resetConfig() {
    this._config.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get configInput() {
    return this._config.internalValue;
  }

  // directory - computed: false, optional: true, required: false
  private _directory?: string; 
  public get directory() {
    return this.getStringAttribute('directory');
  }
  public set directory(value: string) {
    this._directory = value;
  }
  public resetDirectory() {
    this._directory = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get directoryInput() {
    return this._directory;
  }

  // jwt - computed: false, optional: true, required: false
  private _jwt?: string; 
  public get jwt() {
    return this.getStringAttribute('jwt');
  }
  public set jwt(value: string) {
    this._jwt = value;
  }
  public resetJwt() {
    this._jwt = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jwtInput() {
    return this._jwt;
  }
}
export interface WorkersScriptBindingsOutboundParams {
  /**
  * Name of the parameter.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#name WorkersScript#name}
  */
  readonly name: string;
}

export function workersScriptBindingsOutboundParamsToTerraform(struct?: WorkersScriptBindingsOutboundParams | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    name: cdktn.stringToTerraform(struct!.name),
  }
}


export function workersScriptBindingsOutboundParamsToHclTerraform(struct?: WorkersScriptBindingsOutboundParams | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptBindingsOutboundParamsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): WorkersScriptBindingsOutboundParams | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptBindingsOutboundParams | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._name = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._name = value.name;
    }
  }

  // name - computed: true, optional: false, required: true
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }
}

export class WorkersScriptBindingsOutboundParamsList extends cdktn.ComplexList {
  public internalValue? : WorkersScriptBindingsOutboundParams[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): WorkersScriptBindingsOutboundParamsOutputReference {
    return new WorkersScriptBindingsOutboundParamsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface WorkersScriptBindingsOutboundWorker {
  /**
  * Entrypoint to invoke on the outbound worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#entrypoint WorkersScript#entrypoint}
  */
  readonly entrypoint?: string;
  /**
  * Environment of the outbound worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#environment WorkersScript#environment}
  */
  readonly environment?: string;
  /**
  * Name of the outbound worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#service WorkersScript#service}
  */
  readonly service?: string;
}

export function workersScriptBindingsOutboundWorkerToTerraform(struct?: WorkersScriptBindingsOutboundWorker | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    entrypoint: cdktn.stringToTerraform(struct!.entrypoint),
    environment: cdktn.stringToTerraform(struct!.environment),
    service: cdktn.stringToTerraform(struct!.service),
  }
}


export function workersScriptBindingsOutboundWorkerToHclTerraform(struct?: WorkersScriptBindingsOutboundWorker | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    entrypoint: {
      value: cdktn.stringToHclTerraform(struct!.entrypoint),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    environment: {
      value: cdktn.stringToHclTerraform(struct!.environment),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    service: {
      value: cdktn.stringToHclTerraform(struct!.service),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptBindingsOutboundWorkerOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): WorkersScriptBindingsOutboundWorker | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._entrypoint !== undefined) {
      hasAnyValues = true;
      internalValueResult.entrypoint = this._entrypoint;
    }
    if (this._environment !== undefined) {
      hasAnyValues = true;
      internalValueResult.environment = this._environment;
    }
    if (this._service !== undefined) {
      hasAnyValues = true;
      internalValueResult.service = this._service;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptBindingsOutboundWorker | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._entrypoint = undefined;
      this._environment = undefined;
      this._service = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._entrypoint = value.entrypoint;
      this._environment = value.environment;
      this._service = value.service;
    }
  }

  // entrypoint - computed: true, optional: true, required: false
  private _entrypoint?: string; 
  public get entrypoint() {
    return this.getStringAttribute('entrypoint');
  }
  public set entrypoint(value: string) {
    this._entrypoint = value;
  }
  public resetEntrypoint() {
    this._entrypoint = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get entrypointInput() {
    return this._entrypoint;
  }

  // environment - computed: true, optional: true, required: false
  private _environment?: string; 
  public get environment() {
    return this.getStringAttribute('environment');
  }
  public set environment(value: string) {
    this._environment = value;
  }
  public resetEnvironment() {
    this._environment = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get environmentInput() {
    return this._environment;
  }

  // service - computed: true, optional: true, required: false
  private _service?: string; 
  public get service() {
    return this.getStringAttribute('service');
  }
  public set service(value: string) {
    this._service = value;
  }
  public resetService() {
    this._service = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get serviceInput() {
    return this._service;
  }
}
export interface WorkersScriptBindingsOutbound {
  /**
  * Pass information from the Dispatch Worker to the Outbound Worker through the parameters.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#params WorkersScript#params}
  */
  readonly params?: WorkersScriptBindingsOutboundParams[] | cdktn.IResolvable;
  /**
  * Outbound worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#worker WorkersScript#worker}
  */
  readonly worker?: WorkersScriptBindingsOutboundWorker;
}

export function workersScriptBindingsOutboundToTerraform(struct?: WorkersScriptBindingsOutbound | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    params: cdktn.listMapper(workersScriptBindingsOutboundParamsToTerraform, false)(struct!.params),
    worker: workersScriptBindingsOutboundWorkerToTerraform(struct!.worker),
  }
}


export function workersScriptBindingsOutboundToHclTerraform(struct?: WorkersScriptBindingsOutbound | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    params: {
      value: cdktn.listMapperHcl(workersScriptBindingsOutboundParamsToHclTerraform, false)(struct!.params),
      isBlock: true,
      type: "list",
      storageClassType: "WorkersScriptBindingsOutboundParamsList",
    },
    worker: {
      value: workersScriptBindingsOutboundWorkerToHclTerraform(struct!.worker),
      isBlock: true,
      type: "struct",
      storageClassType: "WorkersScriptBindingsOutboundWorker",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptBindingsOutboundOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): WorkersScriptBindingsOutbound | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._params?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.params = this._params?.internalValue;
    }
    if (this._worker?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.worker = this._worker?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptBindingsOutbound | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._params.internalValue = undefined;
      this._worker.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._params.internalValue = value.params;
      this._worker.internalValue = value.worker;
    }
  }

  // params - computed: true, optional: true, required: false
  private _params = new WorkersScriptBindingsOutboundParamsList(this, "params", false);
  public get params() {
    return this._params;
  }
  public putParams(value: WorkersScriptBindingsOutboundParams[] | cdktn.IResolvable) {
    this._params.internalValue = value;
  }
  public resetParams() {
    this._params.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get paramsInput() {
    return this._params.internalValue;
  }

  // worker - computed: true, optional: true, required: false
  private _worker = new WorkersScriptBindingsOutboundWorkerOutputReference(this, "worker");
  public get worker() {
    return this._worker;
  }
  public putWorker(value: WorkersScriptBindingsOutboundWorker) {
    this._worker.internalValue = value;
  }
  public resetWorker() {
    this._worker.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get workerInput() {
    return this._worker.internalValue;
  }
}
export interface WorkersScriptBindingsRetry {
  /**
  * Maximum number of retries after the initial request, not the total number of attempts. Defaults to 4. Zero disables retries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#max_attempts WorkersScript#max_attempts}
  */
  readonly maxAttempts?: number;
  /**
  * Retry timeout in milliseconds, measured from the start of the call. No retry starts after it expires, and a retry still running when it expires is cancelled. This is not a request timeout; it does not limit the initial request, which is still subject to any timeouts set by your Worker. Defaults to 10000.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#timeout_ms WorkersScript#timeout_ms}
  */
  readonly timeoutMs?: number;
}

export function workersScriptBindingsRetryToTerraform(struct?: WorkersScriptBindingsRetry | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    max_attempts: cdktn.numberToTerraform(struct!.maxAttempts),
    timeout_ms: cdktn.numberToTerraform(struct!.timeoutMs),
  }
}


export function workersScriptBindingsRetryToHclTerraform(struct?: WorkersScriptBindingsRetry | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    max_attempts: {
      value: cdktn.numberToHclTerraform(struct!.maxAttempts),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    timeout_ms: {
      value: cdktn.numberToHclTerraform(struct!.timeoutMs),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptBindingsRetryOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): WorkersScriptBindingsRetry | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._maxAttempts !== undefined) {
      hasAnyValues = true;
      internalValueResult.maxAttempts = this._maxAttempts;
    }
    if (this._timeoutMs !== undefined) {
      hasAnyValues = true;
      internalValueResult.timeoutMs = this._timeoutMs;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptBindingsRetry | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._maxAttempts = undefined;
      this._timeoutMs = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._maxAttempts = value.maxAttempts;
      this._timeoutMs = value.timeoutMs;
    }
  }

  // max_attempts - computed: true, optional: true, required: false
  private _maxAttempts?: number; 
  public get maxAttempts() {
    return this.getNumberAttribute('max_attempts');
  }
  public set maxAttempts(value: number) {
    this._maxAttempts = value;
  }
  public resetMaxAttempts() {
    this._maxAttempts = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxAttemptsInput() {
    return this._maxAttempts;
  }

  // timeout_ms - computed: true, optional: true, required: false
  private _timeoutMs?: number; 
  public get timeoutMs() {
    return this.getNumberAttribute('timeout_ms');
  }
  public set timeoutMs(value: number) {
    this._timeoutMs = value;
  }
  public resetTimeoutMs() {
    this._timeoutMs = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get timeoutMsInput() {
    return this._timeoutMs;
  }
}
export interface WorkersScriptBindingsSimple {
  /**
  * The rate limit value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#limit WorkersScript#limit}
  */
  readonly limit: number;
  /**
  * Duration in seconds to apply the mitigation action after the rate limit is exceeded. Valid values are 0 (disabled), 10, or multiples of 60 up to 86400. Must be greater than or equal to the period when non-zero.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#mitigation_timeout WorkersScript#mitigation_timeout}
  */
  readonly mitigationTimeout?: number;
  /**
  * The rate limit period in seconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#period WorkersScript#period}
  */
  readonly period: number;
}

export function workersScriptBindingsSimpleToTerraform(struct?: WorkersScriptBindingsSimple | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    limit: cdktn.numberToTerraform(struct!.limit),
    mitigation_timeout: cdktn.numberToTerraform(struct!.mitigationTimeout),
    period: cdktn.numberToTerraform(struct!.period),
  }
}


export function workersScriptBindingsSimpleToHclTerraform(struct?: WorkersScriptBindingsSimple | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    limit: {
      value: cdktn.numberToHclTerraform(struct!.limit),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    mitigation_timeout: {
      value: cdktn.numberToHclTerraform(struct!.mitigationTimeout),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    period: {
      value: cdktn.numberToHclTerraform(struct!.period),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptBindingsSimpleOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): WorkersScriptBindingsSimple | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._limit !== undefined) {
      hasAnyValues = true;
      internalValueResult.limit = this._limit;
    }
    if (this._mitigationTimeout !== undefined) {
      hasAnyValues = true;
      internalValueResult.mitigationTimeout = this._mitigationTimeout;
    }
    if (this._period !== undefined) {
      hasAnyValues = true;
      internalValueResult.period = this._period;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptBindingsSimple | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._limit = undefined;
      this._mitigationTimeout = undefined;
      this._period = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._limit = value.limit;
      this._mitigationTimeout = value.mitigationTimeout;
      this._period = value.period;
    }
  }

  // limit - computed: true, optional: false, required: true
  private _limit?: number; 
  public get limit() {
    return this.getNumberAttribute('limit');
  }
  public set limit(value: number) {
    this._limit = value;
  }
  // Temporarily expose input value. Use with caution.
  public get limitInput() {
    return this._limit;
  }

  // mitigation_timeout - computed: true, optional: true, required: false
  private _mitigationTimeout?: number; 
  public get mitigationTimeout() {
    return this.getNumberAttribute('mitigation_timeout');
  }
  public set mitigationTimeout(value: number) {
    this._mitigationTimeout = value;
  }
  public resetMitigationTimeout() {
    this._mitigationTimeout = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get mitigationTimeoutInput() {
    return this._mitigationTimeout;
  }

  // period - computed: true, optional: false, required: true
  private _period?: number; 
  public get period() {
    return this.getNumberAttribute('period');
  }
  public set period(value: number) {
    this._period = value;
  }
  // Temporarily expose input value. Use with caution.
  public get periodInput() {
    return this._period;
  }
}
export interface WorkersScriptBindings {
  /**
  * Algorithm-specific key parameters. [Learn more](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/importKey#algorithm).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#algorithm WorkersScript#algorithm}
  */
  readonly algorithm?: string;
  /**
  * List of allowed destination addresses.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#allowed_destination_addresses WorkersScript#allowed_destination_addresses}
  */
  readonly allowedDestinationAddresses?: string[];
  /**
  * List of allowed sender addresses.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#allowed_sender_addresses WorkersScript#allowed_sender_addresses}
  */
  readonly allowedSenderAddresses?: string[];
  /**
  * ID of the Flagship app to bind to for feature flag evaluation.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#app_id WorkersScript#app_id}
  */
  readonly appId?: string;
  /**
  * R2 bucket to bind to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#bucket_name WorkersScript#bucket_name}
  */
  readonly bucketName?: string;
  /**
  * Identifier of the certificate to bind to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#certificate_id WorkersScript#certificate_id}
  */
  readonly certificateId?: string;
  /**
  * The exported class name of the Durable Object.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#class_name WorkersScript#class_name}
  */
  readonly className?: string;
  /**
  * Identifier of the D1 database to bind to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#database_id WorkersScript#database_id}
  */
  readonly databaseId?: string;
  /**
  * The name of the dataset to bind to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#dataset WorkersScript#dataset}
  */
  readonly dataset?: string;
  /**
  * Destination address for the email.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#destination_address WorkersScript#destination_address}
  */
  readonly destinationAddress?: string;
  /**
  * The dispatch namespace the Durable Object script belongs to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#dispatch_namespace WorkersScript#dispatch_namespace}
  */
  readonly dispatchNamespace?: string;
  /**
  * Entrypoint to invoke on the target Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#entrypoint WorkersScript#entrypoint}
  */
  readonly entrypoint?: string;
  /**
  * The environment of the script_name to bind to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#environment WorkersScript#environment}
  */
  readonly environment?: string;
  /**
  * Data format of the key. [Learn more](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/importKey#format).
  * Available values: "raw", "pkcs8", "spki", "jwk".
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#format WorkersScript#format}
  */
  readonly format?: string;
  /**
  * Identifier of the D1 database to bind to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#id WorkersScript#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
  /**
  * Name of the Vectorize index to bind to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#index_name WorkersScript#index_name}
  */
  readonly indexName?: string;
  /**
  * The user-chosen instance name. Must exist at deploy time. The worker can search, chat, update, and manage items/jobs on this instance.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#instance_name WorkersScript#instance_name}
  */
  readonly instanceName?: string;
  /**
  * JSON data to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#json WorkersScript#json}
  */
  readonly json?: string;
  /**
  * The [jurisdiction](https://developers.cloudflare.com/r2/reference/data-location/#jurisdictional-restrictions) of the R2 bucket.
  * Available values: "eu", "fedramp", "fedramp-high", "us".
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#jurisdiction WorkersScript#jurisdiction}
  */
  readonly jurisdiction?: string;
  /**
  * Base64-encoded key data. Required if `format` is "raw", "pkcs8", or "spki".
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#key_base64 WorkersScript#key_base64}
  */
  readonly keyBase64?: string;
  /**
  * Key data in [JSON Web Key](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/importKey#json_web_key) format. Required if `format` is "jwk".
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#key_jwk WorkersScript#key_jwk}
  */
  readonly keyJwk?: string;
  /**
  * A JavaScript variable name for the binding.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#name WorkersScript#name}
  */
  readonly name: string;
  /**
  * The namespace the instance belongs to. Defaults to "default" if omitted. Customers who don't use namespaces can simply omit this field.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#namespace WorkersScript#namespace}
  */
  readonly namespace?: string;
  /**
  * Namespace identifier tag.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#namespace_id WorkersScript#namespace_id}
  */
  readonly namespaceId?: string;
  /**
  * Identifier of the network to bind to. Only "cf1:network" is currently supported. Mutually exclusive with tunnel_id.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#network_id WorkersScript#network_id}
  */
  readonly networkId?: string;
  /**
  * The old name of the inherited binding. If set, the binding will be renamed from `old_name` to `name` in the new version. If not set, the binding will keep the same name between versions.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#old_name WorkersScript#old_name}
  */
  readonly oldName?: string;
  /**
  * Outbound worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#outbound WorkersScript#outbound}
  */
  readonly outbound?: WorkersScriptBindingsOutbound;
  /**
  * The name of the file containing the data content. Only accepted for `service worker syntax` Workers.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#part WorkersScript#part}
  */
  readonly part?: string;
  /**
  * Name of the Pipeline to bind to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#pipeline WorkersScript#pipeline}
  */
  readonly pipeline?: string;
  /**
  * Name of the Queue to bind to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#queue_name WorkersScript#queue_name}
  */
  readonly queueName?: string;
  /**
  * Retry policy for calls made to the Durable Object through this binding. Omitted or null properties use the runtime defaults. These limits are upper bounds and do not enable retries for otherwise ineligible calls.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#retry WorkersScript#retry}
  */
  readonly retry?: WorkersScriptBindingsRetry;
  /**
  * The script where the Durable Object is defined, if it is external to this Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#script_name WorkersScript#script_name}
  */
  readonly scriptName?: string;
  /**
  * Name of the secret in the store.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#secret_name WorkersScript#secret_name}
  */
  readonly secretName?: string;
  /**
  * Name of Worker to bind to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#service WorkersScript#service}
  */
  readonly service?: string;
  /**
  * Identifier of the VPC service to bind to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#service_id WorkersScript#service_id}
  */
  readonly serviceId?: string;
  /**
  * A simple rate limit.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#simple WorkersScript#simple}
  */
  readonly simple?: WorkersScriptBindingsSimple;
  /**
  * ID of the store containing the secret.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#store_id WorkersScript#store_id}
  */
  readonly storeId?: string;
  /**
  * ID of a K2 stream owned by the account deploying the Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#stream WorkersScript#stream}
  */
  readonly stream?: string;
  /**
  * The text value to use.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#text WorkersScript#text}
  */
  readonly text?: string;
  /**
  * UUID of the Cloudflare Tunnel to bind to. Mutually exclusive with network_id.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#tunnel_id WorkersScript#tunnel_id}
  */
  readonly tunnelId?: string;
  /**
  * The kind of resource that the binding provides.
  * Available values: "ai", "ai_search", "ai_search_namespace", "messaging", "analytics_engine", "artifacts", "assets", "browser", "d1", "data_blob", "dispatch_namespace", "durable_object_namespace", "hyperdrive", "inherit", "images", "json", "kv_namespace", "media", "mtls_certificate", "plain_text", "pipelines", "k2", "queue", "ratelimit", "r2_bucket", "secret_text", "send_email", "service", "text_blob", "vectorize", "version_metadata", "secrets_store_secret", "flagship", "secret_key", "workflow", "wasm_module", "vpc_service", "vpc_network", "worker_loader".
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#type WorkersScript#type}
  */
  readonly type: string;
  /**
  * Allowed operations with the key. [Learn more](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/importKey#keyUsages).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#usages WorkersScript#usages}
  */
  readonly usages?: string[];
  /**
  * Identifier for the version to inherit the binding from. This can be a version ID, or the literal "latest" to inherit from the most recently uploaded version, which may not be the deployed version. Defaults to "latest". Only the Workers API version endpoints under `/accounts/{account_id}/workers/workers/{worker_id}/versions` accept a version ID. Other endpoints, including script upload and script version upload, accept only "latest" and reject a version ID with error 10057.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#version_id WorkersScript#version_id}
  */
  readonly versionId?: string;
  /**
  * Name of the Workflow to bind to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#workflow_name WorkersScript#workflow_name}
  */
  readonly workflowName?: string;
}

export function workersScriptBindingsToTerraform(struct?: WorkersScriptBindings | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    algorithm: cdktn.stringToTerraform(struct!.algorithm),
    allowed_destination_addresses: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.allowedDestinationAddresses),
    allowed_sender_addresses: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.allowedSenderAddresses),
    app_id: cdktn.stringToTerraform(struct!.appId),
    bucket_name: cdktn.stringToTerraform(struct!.bucketName),
    certificate_id: cdktn.stringToTerraform(struct!.certificateId),
    class_name: cdktn.stringToTerraform(struct!.className),
    database_id: cdktn.stringToTerraform(struct!.databaseId),
    dataset: cdktn.stringToTerraform(struct!.dataset),
    destination_address: cdktn.stringToTerraform(struct!.destinationAddress),
    dispatch_namespace: cdktn.stringToTerraform(struct!.dispatchNamespace),
    entrypoint: cdktn.stringToTerraform(struct!.entrypoint),
    environment: cdktn.stringToTerraform(struct!.environment),
    format: cdktn.stringToTerraform(struct!.format),
    id: cdktn.stringToTerraform(struct!.id),
    index_name: cdktn.stringToTerraform(struct!.indexName),
    instance_name: cdktn.stringToTerraform(struct!.instanceName),
    json: cdktn.stringToTerraform(struct!.json),
    jurisdiction: cdktn.stringToTerraform(struct!.jurisdiction),
    key_base64: cdktn.stringToTerraform(struct!.keyBase64),
    key_jwk: cdktn.stringToTerraform(struct!.keyJwk),
    name: cdktn.stringToTerraform(struct!.name),
    namespace: cdktn.stringToTerraform(struct!.namespace),
    namespace_id: cdktn.stringToTerraform(struct!.namespaceId),
    network_id: cdktn.stringToTerraform(struct!.networkId),
    old_name: cdktn.stringToTerraform(struct!.oldName),
    outbound: workersScriptBindingsOutboundToTerraform(struct!.outbound),
    part: cdktn.stringToTerraform(struct!.part),
    pipeline: cdktn.stringToTerraform(struct!.pipeline),
    queue_name: cdktn.stringToTerraform(struct!.queueName),
    retry: workersScriptBindingsRetryToTerraform(struct!.retry),
    script_name: cdktn.stringToTerraform(struct!.scriptName),
    secret_name: cdktn.stringToTerraform(struct!.secretName),
    service: cdktn.stringToTerraform(struct!.service),
    service_id: cdktn.stringToTerraform(struct!.serviceId),
    simple: workersScriptBindingsSimpleToTerraform(struct!.simple),
    store_id: cdktn.stringToTerraform(struct!.storeId),
    stream: cdktn.stringToTerraform(struct!.stream),
    text: cdktn.stringToTerraform(struct!.text),
    tunnel_id: cdktn.stringToTerraform(struct!.tunnelId),
    type: cdktn.stringToTerraform(struct!.type),
    usages: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.usages),
    version_id: cdktn.stringToTerraform(struct!.versionId),
    workflow_name: cdktn.stringToTerraform(struct!.workflowName),
  }
}


export function workersScriptBindingsToHclTerraform(struct?: WorkersScriptBindings | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    algorithm: {
      value: cdktn.stringToHclTerraform(struct!.algorithm),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    allowed_destination_addresses: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.allowedDestinationAddresses),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    allowed_sender_addresses: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.allowedSenderAddresses),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    app_id: {
      value: cdktn.stringToHclTerraform(struct!.appId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    bucket_name: {
      value: cdktn.stringToHclTerraform(struct!.bucketName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    certificate_id: {
      value: cdktn.stringToHclTerraform(struct!.certificateId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    class_name: {
      value: cdktn.stringToHclTerraform(struct!.className),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    database_id: {
      value: cdktn.stringToHclTerraform(struct!.databaseId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    dataset: {
      value: cdktn.stringToHclTerraform(struct!.dataset),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    destination_address: {
      value: cdktn.stringToHclTerraform(struct!.destinationAddress),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    dispatch_namespace: {
      value: cdktn.stringToHclTerraform(struct!.dispatchNamespace),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    entrypoint: {
      value: cdktn.stringToHclTerraform(struct!.entrypoint),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    environment: {
      value: cdktn.stringToHclTerraform(struct!.environment),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    format: {
      value: cdktn.stringToHclTerraform(struct!.format),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    id: {
      value: cdktn.stringToHclTerraform(struct!.id),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    index_name: {
      value: cdktn.stringToHclTerraform(struct!.indexName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    instance_name: {
      value: cdktn.stringToHclTerraform(struct!.instanceName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    json: {
      value: cdktn.stringToHclTerraform(struct!.json),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    jurisdiction: {
      value: cdktn.stringToHclTerraform(struct!.jurisdiction),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    key_base64: {
      value: cdktn.stringToHclTerraform(struct!.keyBase64),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    key_jwk: {
      value: cdktn.stringToHclTerraform(struct!.keyJwk),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    namespace: {
      value: cdktn.stringToHclTerraform(struct!.namespace),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    namespace_id: {
      value: cdktn.stringToHclTerraform(struct!.namespaceId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    network_id: {
      value: cdktn.stringToHclTerraform(struct!.networkId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    old_name: {
      value: cdktn.stringToHclTerraform(struct!.oldName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    outbound: {
      value: workersScriptBindingsOutboundToHclTerraform(struct!.outbound),
      isBlock: true,
      type: "struct",
      storageClassType: "WorkersScriptBindingsOutbound",
    },
    part: {
      value: cdktn.stringToHclTerraform(struct!.part),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    pipeline: {
      value: cdktn.stringToHclTerraform(struct!.pipeline),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    queue_name: {
      value: cdktn.stringToHclTerraform(struct!.queueName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    retry: {
      value: workersScriptBindingsRetryToHclTerraform(struct!.retry),
      isBlock: true,
      type: "struct",
      storageClassType: "WorkersScriptBindingsRetry",
    },
    script_name: {
      value: cdktn.stringToHclTerraform(struct!.scriptName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    secret_name: {
      value: cdktn.stringToHclTerraform(struct!.secretName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    service: {
      value: cdktn.stringToHclTerraform(struct!.service),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    service_id: {
      value: cdktn.stringToHclTerraform(struct!.serviceId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    simple: {
      value: workersScriptBindingsSimpleToHclTerraform(struct!.simple),
      isBlock: true,
      type: "struct",
      storageClassType: "WorkersScriptBindingsSimple",
    },
    store_id: {
      value: cdktn.stringToHclTerraform(struct!.storeId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    stream: {
      value: cdktn.stringToHclTerraform(struct!.stream),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    text: {
      value: cdktn.stringToHclTerraform(struct!.text),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    tunnel_id: {
      value: cdktn.stringToHclTerraform(struct!.tunnelId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    type: {
      value: cdktn.stringToHclTerraform(struct!.type),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    usages: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.usages),
      isBlock: false,
      type: "set",
      storageClassType: "stringList",
    },
    version_id: {
      value: cdktn.stringToHclTerraform(struct!.versionId),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    workflow_name: {
      value: cdktn.stringToHclTerraform(struct!.workflowName),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptBindingsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): WorkersScriptBindings | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._algorithm !== undefined) {
      hasAnyValues = true;
      internalValueResult.algorithm = this._algorithm;
    }
    if (this._allowedDestinationAddresses !== undefined) {
      hasAnyValues = true;
      internalValueResult.allowedDestinationAddresses = this._allowedDestinationAddresses;
    }
    if (this._allowedSenderAddresses !== undefined) {
      hasAnyValues = true;
      internalValueResult.allowedSenderAddresses = this._allowedSenderAddresses;
    }
    if (this._appId !== undefined) {
      hasAnyValues = true;
      internalValueResult.appId = this._appId;
    }
    if (this._bucketName !== undefined) {
      hasAnyValues = true;
      internalValueResult.bucketName = this._bucketName;
    }
    if (this._certificateId !== undefined) {
      hasAnyValues = true;
      internalValueResult.certificateId = this._certificateId;
    }
    if (this._className !== undefined) {
      hasAnyValues = true;
      internalValueResult.className = this._className;
    }
    if (this._databaseId !== undefined) {
      hasAnyValues = true;
      internalValueResult.databaseId = this._databaseId;
    }
    if (this._dataset !== undefined) {
      hasAnyValues = true;
      internalValueResult.dataset = this._dataset;
    }
    if (this._destinationAddress !== undefined) {
      hasAnyValues = true;
      internalValueResult.destinationAddress = this._destinationAddress;
    }
    if (this._dispatchNamespace !== undefined) {
      hasAnyValues = true;
      internalValueResult.dispatchNamespace = this._dispatchNamespace;
    }
    if (this._entrypoint !== undefined) {
      hasAnyValues = true;
      internalValueResult.entrypoint = this._entrypoint;
    }
    if (this._environment !== undefined) {
      hasAnyValues = true;
      internalValueResult.environment = this._environment;
    }
    if (this._format !== undefined) {
      hasAnyValues = true;
      internalValueResult.format = this._format;
    }
    if (this._id !== undefined) {
      hasAnyValues = true;
      internalValueResult.id = this._id;
    }
    if (this._indexName !== undefined) {
      hasAnyValues = true;
      internalValueResult.indexName = this._indexName;
    }
    if (this._instanceName !== undefined) {
      hasAnyValues = true;
      internalValueResult.instanceName = this._instanceName;
    }
    if (this._json !== undefined) {
      hasAnyValues = true;
      internalValueResult.json = this._json;
    }
    if (this._jurisdiction !== undefined) {
      hasAnyValues = true;
      internalValueResult.jurisdiction = this._jurisdiction;
    }
    if (this._keyBase64 !== undefined) {
      hasAnyValues = true;
      internalValueResult.keyBase64 = this._keyBase64;
    }
    if (this._keyJwk !== undefined) {
      hasAnyValues = true;
      internalValueResult.keyJwk = this._keyJwk;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._namespace !== undefined) {
      hasAnyValues = true;
      internalValueResult.namespace = this._namespace;
    }
    if (this._namespaceId !== undefined) {
      hasAnyValues = true;
      internalValueResult.namespaceId = this._namespaceId;
    }
    if (this._networkId !== undefined) {
      hasAnyValues = true;
      internalValueResult.networkId = this._networkId;
    }
    if (this._oldName !== undefined) {
      hasAnyValues = true;
      internalValueResult.oldName = this._oldName;
    }
    if (this._outbound?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.outbound = this._outbound?.internalValue;
    }
    if (this._part !== undefined) {
      hasAnyValues = true;
      internalValueResult.part = this._part;
    }
    if (this._pipeline !== undefined) {
      hasAnyValues = true;
      internalValueResult.pipeline = this._pipeline;
    }
    if (this._queueName !== undefined) {
      hasAnyValues = true;
      internalValueResult.queueName = this._queueName;
    }
    if (this._retry?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.retry = this._retry?.internalValue;
    }
    if (this._scriptName !== undefined) {
      hasAnyValues = true;
      internalValueResult.scriptName = this._scriptName;
    }
    if (this._secretName !== undefined) {
      hasAnyValues = true;
      internalValueResult.secretName = this._secretName;
    }
    if (this._service !== undefined) {
      hasAnyValues = true;
      internalValueResult.service = this._service;
    }
    if (this._serviceId !== undefined) {
      hasAnyValues = true;
      internalValueResult.serviceId = this._serviceId;
    }
    if (this._simple?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.simple = this._simple?.internalValue;
    }
    if (this._storeId !== undefined) {
      hasAnyValues = true;
      internalValueResult.storeId = this._storeId;
    }
    if (this._stream !== undefined) {
      hasAnyValues = true;
      internalValueResult.stream = this._stream;
    }
    if (this._text !== undefined) {
      hasAnyValues = true;
      internalValueResult.text = this._text;
    }
    if (this._tunnelId !== undefined) {
      hasAnyValues = true;
      internalValueResult.tunnelId = this._tunnelId;
    }
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    if (this._usages !== undefined) {
      hasAnyValues = true;
      internalValueResult.usages = this._usages;
    }
    if (this._versionId !== undefined) {
      hasAnyValues = true;
      internalValueResult.versionId = this._versionId;
    }
    if (this._workflowName !== undefined) {
      hasAnyValues = true;
      internalValueResult.workflowName = this._workflowName;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptBindings | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._algorithm = undefined;
      this._allowedDestinationAddresses = undefined;
      this._allowedSenderAddresses = undefined;
      this._appId = undefined;
      this._bucketName = undefined;
      this._certificateId = undefined;
      this._className = undefined;
      this._databaseId = undefined;
      this._dataset = undefined;
      this._destinationAddress = undefined;
      this._dispatchNamespace = undefined;
      this._entrypoint = undefined;
      this._environment = undefined;
      this._format = undefined;
      this._id = undefined;
      this._indexName = undefined;
      this._instanceName = undefined;
      this._json = undefined;
      this._jurisdiction = undefined;
      this._keyBase64 = undefined;
      this._keyJwk = undefined;
      this._name = undefined;
      this._namespace = undefined;
      this._namespaceId = undefined;
      this._networkId = undefined;
      this._oldName = undefined;
      this._outbound.internalValue = undefined;
      this._part = undefined;
      this._pipeline = undefined;
      this._queueName = undefined;
      this._retry.internalValue = undefined;
      this._scriptName = undefined;
      this._secretName = undefined;
      this._service = undefined;
      this._serviceId = undefined;
      this._simple.internalValue = undefined;
      this._storeId = undefined;
      this._stream = undefined;
      this._text = undefined;
      this._tunnelId = undefined;
      this._type = undefined;
      this._usages = undefined;
      this._versionId = undefined;
      this._workflowName = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._algorithm = value.algorithm;
      this._allowedDestinationAddresses = value.allowedDestinationAddresses;
      this._allowedSenderAddresses = value.allowedSenderAddresses;
      this._appId = value.appId;
      this._bucketName = value.bucketName;
      this._certificateId = value.certificateId;
      this._className = value.className;
      this._databaseId = value.databaseId;
      this._dataset = value.dataset;
      this._destinationAddress = value.destinationAddress;
      this._dispatchNamespace = value.dispatchNamespace;
      this._entrypoint = value.entrypoint;
      this._environment = value.environment;
      this._format = value.format;
      this._id = value.id;
      this._indexName = value.indexName;
      this._instanceName = value.instanceName;
      this._json = value.json;
      this._jurisdiction = value.jurisdiction;
      this._keyBase64 = value.keyBase64;
      this._keyJwk = value.keyJwk;
      this._name = value.name;
      this._namespace = value.namespace;
      this._namespaceId = value.namespaceId;
      this._networkId = value.networkId;
      this._oldName = value.oldName;
      this._outbound.internalValue = value.outbound;
      this._part = value.part;
      this._pipeline = value.pipeline;
      this._queueName = value.queueName;
      this._retry.internalValue = value.retry;
      this._scriptName = value.scriptName;
      this._secretName = value.secretName;
      this._service = value.service;
      this._serviceId = value.serviceId;
      this._simple.internalValue = value.simple;
      this._storeId = value.storeId;
      this._stream = value.stream;
      this._text = value.text;
      this._tunnelId = value.tunnelId;
      this._type = value.type;
      this._usages = value.usages;
      this._versionId = value.versionId;
      this._workflowName = value.workflowName;
    }
  }

  // algorithm - computed: true, optional: true, required: false
  private _algorithm?: string; 
  public get algorithm() {
    return this.getStringAttribute('algorithm');
  }
  public set algorithm(value: string) {
    this._algorithm = value;
  }
  public resetAlgorithm() {
    this._algorithm = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get algorithmInput() {
    return this._algorithm;
  }

  // allowed_destination_addresses - computed: true, optional: true, required: false
  private _allowedDestinationAddresses?: string[]; 
  public get allowedDestinationAddresses() {
    return this.getListAttribute('allowed_destination_addresses');
  }
  public set allowedDestinationAddresses(value: string[]) {
    this._allowedDestinationAddresses = value;
  }
  public resetAllowedDestinationAddresses() {
    this._allowedDestinationAddresses = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get allowedDestinationAddressesInput() {
    return this._allowedDestinationAddresses;
  }

  // allowed_sender_addresses - computed: true, optional: true, required: false
  private _allowedSenderAddresses?: string[]; 
  public get allowedSenderAddresses() {
    return this.getListAttribute('allowed_sender_addresses');
  }
  public set allowedSenderAddresses(value: string[]) {
    this._allowedSenderAddresses = value;
  }
  public resetAllowedSenderAddresses() {
    this._allowedSenderAddresses = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get allowedSenderAddressesInput() {
    return this._allowedSenderAddresses;
  }

  // app_id - computed: true, optional: true, required: false
  private _appId?: string; 
  public get appId() {
    return this.getStringAttribute('app_id');
  }
  public set appId(value: string) {
    this._appId = value;
  }
  public resetAppId() {
    this._appId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get appIdInput() {
    return this._appId;
  }

  // bucket_name - computed: true, optional: true, required: false
  private _bucketName?: string; 
  public get bucketName() {
    return this.getStringAttribute('bucket_name');
  }
  public set bucketName(value: string) {
    this._bucketName = value;
  }
  public resetBucketName() {
    this._bucketName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bucketNameInput() {
    return this._bucketName;
  }

  // certificate_id - computed: true, optional: true, required: false
  private _certificateId?: string; 
  public get certificateId() {
    return this.getStringAttribute('certificate_id');
  }
  public set certificateId(value: string) {
    this._certificateId = value;
  }
  public resetCertificateId() {
    this._certificateId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get certificateIdInput() {
    return this._certificateId;
  }

  // class_name - computed: true, optional: true, required: false
  private _className?: string; 
  public get className() {
    return this.getStringAttribute('class_name');
  }
  public set className(value: string) {
    this._className = value;
  }
  public resetClassName() {
    this._className = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get classNameInput() {
    return this._className;
  }

  // database_id - computed: true, optional: true, required: false
  private _databaseId?: string; 
  public get databaseId() {
    return this.getStringAttribute('database_id');
  }
  public set databaseId(value: string) {
    this._databaseId = value;
  }
  public resetDatabaseId() {
    this._databaseId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get databaseIdInput() {
    return this._databaseId;
  }

  // dataset - computed: true, optional: true, required: false
  private _dataset?: string; 
  public get dataset() {
    return this.getStringAttribute('dataset');
  }
  public set dataset(value: string) {
    this._dataset = value;
  }
  public resetDataset() {
    this._dataset = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get datasetInput() {
    return this._dataset;
  }

  // destination_address - computed: true, optional: true, required: false
  private _destinationAddress?: string; 
  public get destinationAddress() {
    return this.getStringAttribute('destination_address');
  }
  public set destinationAddress(value: string) {
    this._destinationAddress = value;
  }
  public resetDestinationAddress() {
    this._destinationAddress = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get destinationAddressInput() {
    return this._destinationAddress;
  }

  // dispatch_namespace - computed: true, optional: true, required: false
  private _dispatchNamespace?: string; 
  public get dispatchNamespace() {
    return this.getStringAttribute('dispatch_namespace');
  }
  public set dispatchNamespace(value: string) {
    this._dispatchNamespace = value;
  }
  public resetDispatchNamespace() {
    this._dispatchNamespace = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dispatchNamespaceInput() {
    return this._dispatchNamespace;
  }

  // entrypoint - computed: true, optional: true, required: false
  private _entrypoint?: string; 
  public get entrypoint() {
    return this.getStringAttribute('entrypoint');
  }
  public set entrypoint(value: string) {
    this._entrypoint = value;
  }
  public resetEntrypoint() {
    this._entrypoint = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get entrypointInput() {
    return this._entrypoint;
  }

  // environment - computed: true, optional: true, required: false
  private _environment?: string; 
  public get environment() {
    return this.getStringAttribute('environment');
  }
  public set environment(value: string) {
    this._environment = value;
  }
  public resetEnvironment() {
    this._environment = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get environmentInput() {
    return this._environment;
  }

  // format - computed: true, optional: true, required: false
  private _format?: string; 
  public get format() {
    return this.getStringAttribute('format');
  }
  public set format(value: string) {
    this._format = value;
  }
  public resetFormat() {
    this._format = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get formatInput() {
    return this._format;
  }

  // id - computed: true, optional: true, required: false
  private _id?: string; 
  public get id() {
    return this.getStringAttribute('id');
  }
  public set id(value: string) {
    this._id = value;
  }
  public resetId() {
    this._id = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get idInput() {
    return this._id;
  }

  // index_name - computed: true, optional: true, required: false
  private _indexName?: string; 
  public get indexName() {
    return this.getStringAttribute('index_name');
  }
  public set indexName(value: string) {
    this._indexName = value;
  }
  public resetIndexName() {
    this._indexName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get indexNameInput() {
    return this._indexName;
  }

  // instance_name - computed: true, optional: true, required: false
  private _instanceName?: string; 
  public get instanceName() {
    return this.getStringAttribute('instance_name');
  }
  public set instanceName(value: string) {
    this._instanceName = value;
  }
  public resetInstanceName() {
    this._instanceName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get instanceNameInput() {
    return this._instanceName;
  }

  // json - computed: true, optional: true, required: false
  private _json?: string; 
  public get json() {
    return this.getStringAttribute('json');
  }
  public set json(value: string) {
    this._json = value;
  }
  public resetJson() {
    this._json = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jsonInput() {
    return this._json;
  }

  // jurisdiction - computed: true, optional: true, required: false
  private _jurisdiction?: string; 
  public get jurisdiction() {
    return this.getStringAttribute('jurisdiction');
  }
  public set jurisdiction(value: string) {
    this._jurisdiction = value;
  }
  public resetJurisdiction() {
    this._jurisdiction = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get jurisdictionInput() {
    return this._jurisdiction;
  }

  // key_base64 - computed: true, optional: true, required: false
  private _keyBase64?: string; 
  public get keyBase64() {
    return this.getStringAttribute('key_base64');
  }
  public set keyBase64(value: string) {
    this._keyBase64 = value;
  }
  public resetKeyBase64() {
    this._keyBase64 = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get keyBase64Input() {
    return this._keyBase64;
  }

  // key_jwk - computed: true, optional: true, required: false
  private _keyJwk?: string; 
  public get keyJwk() {
    return this.getStringAttribute('key_jwk');
  }
  public set keyJwk(value: string) {
    this._keyJwk = value;
  }
  public resetKeyJwk() {
    this._keyJwk = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get keyJwkInput() {
    return this._keyJwk;
  }

  // name - computed: true, optional: false, required: true
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // namespace - computed: true, optional: true, required: false
  private _namespace?: string; 
  public get namespace() {
    return this.getStringAttribute('namespace');
  }
  public set namespace(value: string) {
    this._namespace = value;
  }
  public resetNamespace() {
    this._namespace = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get namespaceInput() {
    return this._namespace;
  }

  // namespace_id - computed: true, optional: true, required: false
  private _namespaceId?: string; 
  public get namespaceId() {
    return this.getStringAttribute('namespace_id');
  }
  public set namespaceId(value: string) {
    this._namespaceId = value;
  }
  public resetNamespaceId() {
    this._namespaceId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get namespaceIdInput() {
    return this._namespaceId;
  }

  // network_id - computed: true, optional: true, required: false
  private _networkId?: string; 
  public get networkId() {
    return this.getStringAttribute('network_id');
  }
  public set networkId(value: string) {
    this._networkId = value;
  }
  public resetNetworkId() {
    this._networkId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get networkIdInput() {
    return this._networkId;
  }

  // old_name - computed: true, optional: true, required: false
  private _oldName?: string; 
  public get oldName() {
    return this.getStringAttribute('old_name');
  }
  public set oldName(value: string) {
    this._oldName = value;
  }
  public resetOldName() {
    this._oldName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get oldNameInput() {
    return this._oldName;
  }

  // outbound - computed: true, optional: true, required: false
  private _outbound = new WorkersScriptBindingsOutboundOutputReference(this, "outbound");
  public get outbound() {
    return this._outbound;
  }
  public putOutbound(value: WorkersScriptBindingsOutbound) {
    this._outbound.internalValue = value;
  }
  public resetOutbound() {
    this._outbound.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get outboundInput() {
    return this._outbound.internalValue;
  }

  // part - computed: true, optional: true, required: false
  private _part?: string; 
  public get part() {
    return this.getStringAttribute('part');
  }
  public set part(value: string) {
    this._part = value;
  }
  public resetPart() {
    this._part = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get partInput() {
    return this._part;
  }

  // pipeline - computed: true, optional: true, required: false
  private _pipeline?: string; 
  public get pipeline() {
    return this.getStringAttribute('pipeline');
  }
  public set pipeline(value: string) {
    this._pipeline = value;
  }
  public resetPipeline() {
    this._pipeline = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get pipelineInput() {
    return this._pipeline;
  }

  // queue_name - computed: true, optional: true, required: false
  private _queueName?: string; 
  public get queueName() {
    return this.getStringAttribute('queue_name');
  }
  public set queueName(value: string) {
    this._queueName = value;
  }
  public resetQueueName() {
    this._queueName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get queueNameInput() {
    return this._queueName;
  }

  // retry - computed: true, optional: true, required: false
  private _retry = new WorkersScriptBindingsRetryOutputReference(this, "retry");
  public get retry() {
    return this._retry;
  }
  public putRetry(value: WorkersScriptBindingsRetry) {
    this._retry.internalValue = value;
  }
  public resetRetry() {
    this._retry.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get retryInput() {
    return this._retry.internalValue;
  }

  // script_name - computed: true, optional: true, required: false
  private _scriptName?: string; 
  public get scriptName() {
    return this.getStringAttribute('script_name');
  }
  public set scriptName(value: string) {
    this._scriptName = value;
  }
  public resetScriptName() {
    this._scriptName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get scriptNameInput() {
    return this._scriptName;
  }

  // secret_name - computed: true, optional: true, required: false
  private _secretName?: string; 
  public get secretName() {
    return this.getStringAttribute('secret_name');
  }
  public set secretName(value: string) {
    this._secretName = value;
  }
  public resetSecretName() {
    this._secretName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get secretNameInput() {
    return this._secretName;
  }

  // service - computed: true, optional: true, required: false
  private _service?: string; 
  public get service() {
    return this.getStringAttribute('service');
  }
  public set service(value: string) {
    this._service = value;
  }
  public resetService() {
    this._service = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get serviceInput() {
    return this._service;
  }

  // service_id - computed: true, optional: true, required: false
  private _serviceId?: string; 
  public get serviceId() {
    return this.getStringAttribute('service_id');
  }
  public set serviceId(value: string) {
    this._serviceId = value;
  }
  public resetServiceId() {
    this._serviceId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get serviceIdInput() {
    return this._serviceId;
  }

  // simple - computed: true, optional: true, required: false
  private _simple = new WorkersScriptBindingsSimpleOutputReference(this, "simple");
  public get simple() {
    return this._simple;
  }
  public putSimple(value: WorkersScriptBindingsSimple) {
    this._simple.internalValue = value;
  }
  public resetSimple() {
    this._simple.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get simpleInput() {
    return this._simple.internalValue;
  }

  // store_id - computed: true, optional: true, required: false
  private _storeId?: string; 
  public get storeId() {
    return this.getStringAttribute('store_id');
  }
  public set storeId(value: string) {
    this._storeId = value;
  }
  public resetStoreId() {
    this._storeId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get storeIdInput() {
    return this._storeId;
  }

  // stream - computed: true, optional: true, required: false
  private _stream?: string; 
  public get stream() {
    return this.getStringAttribute('stream');
  }
  public set stream(value: string) {
    this._stream = value;
  }
  public resetStream() {
    this._stream = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get streamInput() {
    return this._stream;
  }

  // text - computed: true, optional: true, required: false
  private _text?: string; 
  public get text() {
    return this.getStringAttribute('text');
  }
  public set text(value: string) {
    this._text = value;
  }
  public resetText() {
    this._text = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get textInput() {
    return this._text;
  }

  // tunnel_id - computed: true, optional: true, required: false
  private _tunnelId?: string; 
  public get tunnelId() {
    return this.getStringAttribute('tunnel_id');
  }
  public set tunnelId(value: string) {
    this._tunnelId = value;
  }
  public resetTunnelId() {
    this._tunnelId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tunnelIdInput() {
    return this._tunnelId;
  }

  // type - computed: true, optional: false, required: true
  private _type?: string; 
  public get type() {
    return this.getStringAttribute('type');
  }
  public set type(value: string) {
    this._type = value;
  }
  // Temporarily expose input value. Use with caution.
  public get typeInput() {
    return this._type;
  }

  // usages - computed: true, optional: true, required: false
  private _usages?: string[]; 
  public get usages() {
    return cdktn.Fn.tolist(this.getListAttribute('usages'));
  }
  public set usages(value: string[]) {
    this._usages = value;
  }
  public resetUsages() {
    this._usages = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get usagesInput() {
    return this._usages;
  }

  // version_id - computed: true, optional: true, required: false
  private _versionId?: string; 
  public get versionId() {
    return this.getStringAttribute('version_id');
  }
  public set versionId(value: string) {
    this._versionId = value;
  }
  public resetVersionId() {
    this._versionId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get versionIdInput() {
    return this._versionId;
  }

  // workflow_name - computed: true, optional: true, required: false
  private _workflowName?: string; 
  public get workflowName() {
    return this.getStringAttribute('workflow_name');
  }
  public set workflowName(value: string) {
    this._workflowName = value;
  }
  public resetWorkflowName() {
    this._workflowName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get workflowNameInput() {
    return this._workflowName;
  }
}

export class WorkersScriptBindingsList extends cdktn.ComplexList {
  public internalValue? : WorkersScriptBindings[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): WorkersScriptBindingsOutputReference {
    return new WorkersScriptBindingsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface WorkersScriptCacheOptions {
  /**
  * Whether cached responses are shared across Worker version
  * uploads. This is independent of `enabled`. It can stay true
  * while caching is off, so the preference survives turning
  * caching off and back on.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#cross_version_cache WorkersScript#cross_version_cache}
  */
  readonly crossVersionCache?: boolean | cdktn.IResolvable;
  /**
  * Whether caching is enabled for this Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#enabled WorkersScript#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
}

export function workersScriptCacheOptionsToTerraform(struct?: WorkersScriptCacheOptions | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    cross_version_cache: cdktn.booleanToTerraform(struct!.crossVersionCache),
    enabled: cdktn.booleanToTerraform(struct!.enabled),
  }
}


export function workersScriptCacheOptionsToHclTerraform(struct?: WorkersScriptCacheOptions | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    cross_version_cache: {
      value: cdktn.booleanToHclTerraform(struct!.crossVersionCache),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    enabled: {
      value: cdktn.booleanToHclTerraform(struct!.enabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptCacheOptionsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): WorkersScriptCacheOptions | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._crossVersionCache !== undefined) {
      hasAnyValues = true;
      internalValueResult.crossVersionCache = this._crossVersionCache;
    }
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptCacheOptions | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._crossVersionCache = undefined;
      this._enabled = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._crossVersionCache = value.crossVersionCache;
      this._enabled = value.enabled;
    }
  }

  // cross_version_cache - computed: true, optional: true, required: false
  private _crossVersionCache?: boolean | cdktn.IResolvable; 
  public get crossVersionCache() {
    return this.getBooleanAttribute('cross_version_cache');
  }
  public set crossVersionCache(value: boolean | cdktn.IResolvable) {
    this._crossVersionCache = value;
  }
  public resetCrossVersionCache() {
    this._crossVersionCache = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get crossVersionCacheInput() {
    return this._crossVersionCache;
  }

  // enabled - computed: true, optional: true, required: false
  private _enabled?: boolean | cdktn.IResolvable; 
  public get enabled() {
    return this.getBooleanAttribute('enabled');
  }
  public set enabled(value: boolean | cdktn.IResolvable) {
    this._enabled = value;
  }
  public resetEnabled() {
    this._enabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get enabledInput() {
    return this._enabled;
  }
}
export interface WorkersScriptCodeUpdateStrategy {
  /**
  * Set the maximum number of seconds to wait before forcing the update. When omitted, the default maximum delay applies.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#max_delay WorkersScript#max_delay}
  */
  readonly maxDelay?: number;
  /**
  * Apply Durable Object code updates immediately.
  * Available values: "immediate", "deferred".
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#mode WorkersScript#mode}
  */
  readonly mode: string;
}

export function workersScriptCodeUpdateStrategyToTerraform(struct?: WorkersScriptCodeUpdateStrategy | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    max_delay: cdktn.numberToTerraform(struct!.maxDelay),
    mode: cdktn.stringToTerraform(struct!.mode),
  }
}


export function workersScriptCodeUpdateStrategyToHclTerraform(struct?: WorkersScriptCodeUpdateStrategy | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    max_delay: {
      value: cdktn.numberToHclTerraform(struct!.maxDelay),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    mode: {
      value: cdktn.stringToHclTerraform(struct!.mode),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptCodeUpdateStrategyOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): WorkersScriptCodeUpdateStrategy | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._maxDelay !== undefined) {
      hasAnyValues = true;
      internalValueResult.maxDelay = this._maxDelay;
    }
    if (this._mode !== undefined) {
      hasAnyValues = true;
      internalValueResult.mode = this._mode;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptCodeUpdateStrategy | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._maxDelay = undefined;
      this._mode = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._maxDelay = value.maxDelay;
      this._mode = value.mode;
    }
  }

  // max_delay - computed: false, optional: true, required: false
  private _maxDelay?: number; 
  public get maxDelay() {
    return this.getNumberAttribute('max_delay');
  }
  public set maxDelay(value: number) {
    this._maxDelay = value;
  }
  public resetMaxDelay() {
    this._maxDelay = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get maxDelayInput() {
    return this._maxDelay;
  }

  // mode - computed: false, optional: false, required: true
  private _mode?: string; 
  public get mode() {
    return this.getStringAttribute('mode');
  }
  public set mode(value: string) {
    this._mode = value;
  }
  // Temporarily expose input value. Use with caution.
  public get modeInput() {
    return this._mode;
  }
}
export interface WorkersScriptExportsCache {
  /**
  * Whether caching is enabled for this entrypoint.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#enabled WorkersScript#enabled}
  */
  readonly enabled: boolean | cdktn.IResolvable;
}

export function workersScriptExportsCacheToTerraform(struct?: WorkersScriptExportsCache | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
  }
}


export function workersScriptExportsCacheToHclTerraform(struct?: WorkersScriptExportsCache | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    enabled: {
      value: cdktn.booleanToHclTerraform(struct!.enabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptExportsCacheOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): WorkersScriptExportsCache | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptExportsCache | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._enabled = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._enabled = value.enabled;
    }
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
}
export interface WorkersScriptExports {
  /**
  * Per-entrypoint cache override. When present, this overrides the top-level `cache_options` for this specific entrypoint.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#cache WorkersScript#cache}
  */
  readonly cache?: WorkersScriptExportsCache;
  /**
  * The kind of entrypoint. A `type: worker` entry overrides the top-level `cache_options` for this specific entrypoint.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#type WorkersScript#type}
  */
  readonly type: string;
}

export function workersScriptExportsToTerraform(struct?: WorkersScriptExports | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    cache: workersScriptExportsCacheToTerraform(struct!.cache),
    type: cdktn.stringToTerraform(struct!.type),
  }
}


export function workersScriptExportsToHclTerraform(struct?: WorkersScriptExports | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    cache: {
      value: workersScriptExportsCacheToHclTerraform(struct!.cache),
      isBlock: true,
      type: "struct",
      storageClassType: "WorkersScriptExportsCache",
    },
    type: {
      value: cdktn.stringToHclTerraform(struct!.type),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptExportsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectKey the key of this item in the map
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectKey: string) {
    super(terraformResource, terraformAttribute, false, complexObjectKey);
  }

  public get internalValue(): WorkersScriptExports | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._cache?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.cache = this._cache?.internalValue;
    }
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptExports | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._cache.internalValue = undefined;
      this._type = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._cache.internalValue = value.cache;
      this._type = value.type;
    }
  }

  // cache - computed: false, optional: true, required: false
  private _cache = new WorkersScriptExportsCacheOutputReference(this, "cache");
  public get cache() {
    return this._cache;
  }
  public putCache(value: WorkersScriptExportsCache) {
    this._cache.internalValue = value;
  }
  public resetCache() {
    this._cache.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cacheInput() {
    return this._cache.internalValue;
  }

  // type - computed: false, optional: false, required: true
  private _type?: string; 
  public get type() {
    return this.getStringAttribute('type');
  }
  public set type(value: string) {
    this._type = value;
  }
  // Temporarily expose input value. Use with caution.
  public get typeInput() {
    return this._type;
  }
}

export class WorkersScriptExportsMap extends cdktn.ComplexMap {
  public internalValue? : { [key: string]: WorkersScriptExports } | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute);
  }

  /**
  * @param key the key of the item to return
  */
  public get(key: string): WorkersScriptExportsOutputReference {
    return new WorkersScriptExportsOutputReference(this.terraformResource, this.terraformAttribute, key);
  }
}
export interface WorkersScriptFiles {
  /**
  * Base64-encoded file content.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#content_base64 WorkersScript#content_base64}
  */
  readonly contentBase64?: string;
  /**
  * Path to the file content.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#content_file WorkersScript#content_file}
  */
  readonly contentFile?: string;
  /**
  * Content type of the file, such as `application/wasm`, `text/plain`, or `application/octet-stream`.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#content_type WorkersScript#content_type}
  */
  readonly contentType: string;
}

export function workersScriptFilesToTerraform(struct?: WorkersScriptFiles | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    content_base64: cdktn.stringToTerraform(struct!.contentBase64),
    content_file: cdktn.stringToTerraform(struct!.contentFile),
    content_type: cdktn.stringToTerraform(struct!.contentType),
  }
}


export function workersScriptFilesToHclTerraform(struct?: WorkersScriptFiles | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    content_base64: {
      value: cdktn.stringToHclTerraform(struct!.contentBase64),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    content_file: {
      value: cdktn.stringToHclTerraform(struct!.contentFile),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    content_type: {
      value: cdktn.stringToHclTerraform(struct!.contentType),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptFilesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectKey the key of this item in the map
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectKey: string) {
    super(terraformResource, terraformAttribute, false, complexObjectKey);
  }

  public get internalValue(): WorkersScriptFiles | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._contentBase64 !== undefined) {
      hasAnyValues = true;
      internalValueResult.contentBase64 = this._contentBase64;
    }
    if (this._contentFile !== undefined) {
      hasAnyValues = true;
      internalValueResult.contentFile = this._contentFile;
    }
    if (this._contentType !== undefined) {
      hasAnyValues = true;
      internalValueResult.contentType = this._contentType;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptFiles | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._contentBase64 = undefined;
      this._contentFile = undefined;
      this._contentType = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._contentBase64 = value.contentBase64;
      this._contentFile = value.contentFile;
      this._contentType = value.contentType;
    }
  }

  // content_base64 - computed: false, optional: true, required: false
  private _contentBase64?: string; 
  public get contentBase64() {
    return this.getStringAttribute('content_base64');
  }
  public set contentBase64(value: string) {
    this._contentBase64 = value;
  }
  public resetContentBase64() {
    this._contentBase64 = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get contentBase64Input() {
    return this._contentBase64;
  }

  // content_file - computed: false, optional: true, required: false
  private _contentFile?: string; 
  public get contentFile() {
    return this.getStringAttribute('content_file');
  }
  public set contentFile(value: string) {
    this._contentFile = value;
  }
  public resetContentFile() {
    this._contentFile = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get contentFileInput() {
    return this._contentFile;
  }

  // content_sha256 - computed: true, optional: false, required: false
  public get contentSha256() {
    return this.getStringAttribute('content_sha256');
  }

  // content_type - computed: false, optional: false, required: true
  private _contentType?: string; 
  public get contentType() {
    return this.getStringAttribute('content_type');
  }
  public set contentType(value: string) {
    this._contentType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get contentTypeInput() {
    return this._contentType;
  }
}

export class WorkersScriptFilesMap extends cdktn.ComplexMap {
  public internalValue? : { [key: string]: WorkersScriptFiles } | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute);
  }

  /**
  * @param key the key of the item to return
  */
  public get(key: string): WorkersScriptFilesOutputReference {
    return new WorkersScriptFilesOutputReference(this.terraformResource, this.terraformAttribute, key);
  }
}
export interface WorkersScriptLimits {
  /**
  * The amount of CPU time this Worker can use in milliseconds.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#cpu_ms WorkersScript#cpu_ms}
  */
  readonly cpuMs?: number;
  /**
  * The number of subrequests this Worker can make per request.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#subrequests WorkersScript#subrequests}
  */
  readonly subrequests?: number;
}

export function workersScriptLimitsToTerraform(struct?: WorkersScriptLimits | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    cpu_ms: cdktn.numberToTerraform(struct!.cpuMs),
    subrequests: cdktn.numberToTerraform(struct!.subrequests),
  }
}


export function workersScriptLimitsToHclTerraform(struct?: WorkersScriptLimits | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    cpu_ms: {
      value: cdktn.numberToHclTerraform(struct!.cpuMs),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    subrequests: {
      value: cdktn.numberToHclTerraform(struct!.subrequests),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptLimitsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): WorkersScriptLimits | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._cpuMs !== undefined) {
      hasAnyValues = true;
      internalValueResult.cpuMs = this._cpuMs;
    }
    if (this._subrequests !== undefined) {
      hasAnyValues = true;
      internalValueResult.subrequests = this._subrequests;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptLimits | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._cpuMs = undefined;
      this._subrequests = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._cpuMs = value.cpuMs;
      this._subrequests = value.subrequests;
    }
  }

  // cpu_ms - computed: false, optional: true, required: false
  private _cpuMs?: number; 
  public get cpuMs() {
    return this.getNumberAttribute('cpu_ms');
  }
  public set cpuMs(value: number) {
    this._cpuMs = value;
  }
  public resetCpuMs() {
    this._cpuMs = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cpuMsInput() {
    return this._cpuMs;
  }

  // subrequests - computed: false, optional: true, required: false
  private _subrequests?: number; 
  public get subrequests() {
    return this.getNumberAttribute('subrequests');
  }
  public set subrequests(value: number) {
    this._subrequests = value;
  }
  public resetSubrequests() {
    this._subrequests = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get subrequestsInput() {
    return this._subrequests;
  }
}
export interface WorkersScriptMigrationsRenamedClasses {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#from WorkersScript#from}
  */
  readonly from?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#to WorkersScript#to}
  */
  readonly to?: string;
}

export function workersScriptMigrationsRenamedClassesToTerraform(struct?: WorkersScriptMigrationsRenamedClasses | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    from: cdktn.stringToTerraform(struct!.from),
    to: cdktn.stringToTerraform(struct!.to),
  }
}


export function workersScriptMigrationsRenamedClassesToHclTerraform(struct?: WorkersScriptMigrationsRenamedClasses | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    from: {
      value: cdktn.stringToHclTerraform(struct!.from),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    to: {
      value: cdktn.stringToHclTerraform(struct!.to),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptMigrationsRenamedClassesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): WorkersScriptMigrationsRenamedClasses | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._from !== undefined) {
      hasAnyValues = true;
      internalValueResult.from = this._from;
    }
    if (this._to !== undefined) {
      hasAnyValues = true;
      internalValueResult.to = this._to;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptMigrationsRenamedClasses | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._from = undefined;
      this._to = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._from = value.from;
      this._to = value.to;
    }
  }

  // from - computed: false, optional: true, required: false
  private _from?: string; 
  public get from() {
    return this.getStringAttribute('from');
  }
  public set from(value: string) {
    this._from = value;
  }
  public resetFrom() {
    this._from = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fromInput() {
    return this._from;
  }

  // to - computed: false, optional: true, required: false
  private _to?: string; 
  public get to() {
    return this.getStringAttribute('to');
  }
  public set to(value: string) {
    this._to = value;
  }
  public resetTo() {
    this._to = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get toInput() {
    return this._to;
  }
}

export class WorkersScriptMigrationsRenamedClassesList extends cdktn.ComplexList {
  public internalValue? : WorkersScriptMigrationsRenamedClasses[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): WorkersScriptMigrationsRenamedClassesOutputReference {
    return new WorkersScriptMigrationsRenamedClassesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface WorkersScriptMigrationsStepsRenamedClasses {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#from WorkersScript#from}
  */
  readonly from?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#to WorkersScript#to}
  */
  readonly to?: string;
}

export function workersScriptMigrationsStepsRenamedClassesToTerraform(struct?: WorkersScriptMigrationsStepsRenamedClasses | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    from: cdktn.stringToTerraform(struct!.from),
    to: cdktn.stringToTerraform(struct!.to),
  }
}


export function workersScriptMigrationsStepsRenamedClassesToHclTerraform(struct?: WorkersScriptMigrationsStepsRenamedClasses | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    from: {
      value: cdktn.stringToHclTerraform(struct!.from),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    to: {
      value: cdktn.stringToHclTerraform(struct!.to),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptMigrationsStepsRenamedClassesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): WorkersScriptMigrationsStepsRenamedClasses | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._from !== undefined) {
      hasAnyValues = true;
      internalValueResult.from = this._from;
    }
    if (this._to !== undefined) {
      hasAnyValues = true;
      internalValueResult.to = this._to;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptMigrationsStepsRenamedClasses | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._from = undefined;
      this._to = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._from = value.from;
      this._to = value.to;
    }
  }

  // from - computed: false, optional: true, required: false
  private _from?: string; 
  public get from() {
    return this.getStringAttribute('from');
  }
  public set from(value: string) {
    this._from = value;
  }
  public resetFrom() {
    this._from = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fromInput() {
    return this._from;
  }

  // to - computed: false, optional: true, required: false
  private _to?: string; 
  public get to() {
    return this.getStringAttribute('to');
  }
  public set to(value: string) {
    this._to = value;
  }
  public resetTo() {
    this._to = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get toInput() {
    return this._to;
  }
}

export class WorkersScriptMigrationsStepsRenamedClassesList extends cdktn.ComplexList {
  public internalValue? : WorkersScriptMigrationsStepsRenamedClasses[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): WorkersScriptMigrationsStepsRenamedClassesOutputReference {
    return new WorkersScriptMigrationsStepsRenamedClassesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface WorkersScriptMigrationsStepsTransferredClasses {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#from WorkersScript#from}
  */
  readonly from?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#from_script WorkersScript#from_script}
  */
  readonly fromScript?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#to WorkersScript#to}
  */
  readonly to?: string;
}

export function workersScriptMigrationsStepsTransferredClassesToTerraform(struct?: WorkersScriptMigrationsStepsTransferredClasses | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    from: cdktn.stringToTerraform(struct!.from),
    from_script: cdktn.stringToTerraform(struct!.fromScript),
    to: cdktn.stringToTerraform(struct!.to),
  }
}


export function workersScriptMigrationsStepsTransferredClassesToHclTerraform(struct?: WorkersScriptMigrationsStepsTransferredClasses | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    from: {
      value: cdktn.stringToHclTerraform(struct!.from),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    from_script: {
      value: cdktn.stringToHclTerraform(struct!.fromScript),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    to: {
      value: cdktn.stringToHclTerraform(struct!.to),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptMigrationsStepsTransferredClassesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): WorkersScriptMigrationsStepsTransferredClasses | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._from !== undefined) {
      hasAnyValues = true;
      internalValueResult.from = this._from;
    }
    if (this._fromScript !== undefined) {
      hasAnyValues = true;
      internalValueResult.fromScript = this._fromScript;
    }
    if (this._to !== undefined) {
      hasAnyValues = true;
      internalValueResult.to = this._to;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptMigrationsStepsTransferredClasses | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._from = undefined;
      this._fromScript = undefined;
      this._to = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._from = value.from;
      this._fromScript = value.fromScript;
      this._to = value.to;
    }
  }

  // from - computed: false, optional: true, required: false
  private _from?: string; 
  public get from() {
    return this.getStringAttribute('from');
  }
  public set from(value: string) {
    this._from = value;
  }
  public resetFrom() {
    this._from = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fromInput() {
    return this._from;
  }

  // from_script - computed: false, optional: true, required: false
  private _fromScript?: string; 
  public get fromScript() {
    return this.getStringAttribute('from_script');
  }
  public set fromScript(value: string) {
    this._fromScript = value;
  }
  public resetFromScript() {
    this._fromScript = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fromScriptInput() {
    return this._fromScript;
  }

  // to - computed: false, optional: true, required: false
  private _to?: string; 
  public get to() {
    return this.getStringAttribute('to');
  }
  public set to(value: string) {
    this._to = value;
  }
  public resetTo() {
    this._to = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get toInput() {
    return this._to;
  }
}

export class WorkersScriptMigrationsStepsTransferredClassesList extends cdktn.ComplexList {
  public internalValue? : WorkersScriptMigrationsStepsTransferredClasses[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): WorkersScriptMigrationsStepsTransferredClassesOutputReference {
    return new WorkersScriptMigrationsStepsTransferredClassesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface WorkersScriptMigrationsSteps {
  /**
  * A list of classes to delete Durable Object namespaces from.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#deleted_classes WorkersScript#deleted_classes}
  */
  readonly deletedClasses?: string[];
  /**
  * A list of classes to create Durable Object namespaces from.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#new_classes WorkersScript#new_classes}
  */
  readonly newClasses?: string[];
  /**
  * A list of classes to create Durable Object namespaces with SQLite from.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#new_sqlite_classes WorkersScript#new_sqlite_classes}
  */
  readonly newSqliteClasses?: string[];
  /**
  * A list of classes with Durable Object namespaces that were renamed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#renamed_classes WorkersScript#renamed_classes}
  */
  readonly renamedClasses?: WorkersScriptMigrationsStepsRenamedClasses[] | cdktn.IResolvable;
  /**
  * A list of transfers for Durable Object namespaces from a different Worker and class to a class defined in this Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#transferred_classes WorkersScript#transferred_classes}
  */
  readonly transferredClasses?: WorkersScriptMigrationsStepsTransferredClasses[] | cdktn.IResolvable;
}

export function workersScriptMigrationsStepsToTerraform(struct?: WorkersScriptMigrationsSteps | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    deleted_classes: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.deletedClasses),
    new_classes: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.newClasses),
    new_sqlite_classes: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.newSqliteClasses),
    renamed_classes: cdktn.listMapper(workersScriptMigrationsStepsRenamedClassesToTerraform, false)(struct!.renamedClasses),
    transferred_classes: cdktn.listMapper(workersScriptMigrationsStepsTransferredClassesToTerraform, false)(struct!.transferredClasses),
  }
}


export function workersScriptMigrationsStepsToHclTerraform(struct?: WorkersScriptMigrationsSteps | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    deleted_classes: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.deletedClasses),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    new_classes: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.newClasses),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    new_sqlite_classes: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.newSqliteClasses),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    renamed_classes: {
      value: cdktn.listMapperHcl(workersScriptMigrationsStepsRenamedClassesToHclTerraform, false)(struct!.renamedClasses),
      isBlock: true,
      type: "list",
      storageClassType: "WorkersScriptMigrationsStepsRenamedClassesList",
    },
    transferred_classes: {
      value: cdktn.listMapperHcl(workersScriptMigrationsStepsTransferredClassesToHclTerraform, false)(struct!.transferredClasses),
      isBlock: true,
      type: "list",
      storageClassType: "WorkersScriptMigrationsStepsTransferredClassesList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptMigrationsStepsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): WorkersScriptMigrationsSteps | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._deletedClasses !== undefined) {
      hasAnyValues = true;
      internalValueResult.deletedClasses = this._deletedClasses;
    }
    if (this._newClasses !== undefined) {
      hasAnyValues = true;
      internalValueResult.newClasses = this._newClasses;
    }
    if (this._newSqliteClasses !== undefined) {
      hasAnyValues = true;
      internalValueResult.newSqliteClasses = this._newSqliteClasses;
    }
    if (this._renamedClasses?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.renamedClasses = this._renamedClasses?.internalValue;
    }
    if (this._transferredClasses?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.transferredClasses = this._transferredClasses?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptMigrationsSteps | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._deletedClasses = undefined;
      this._newClasses = undefined;
      this._newSqliteClasses = undefined;
      this._renamedClasses.internalValue = undefined;
      this._transferredClasses.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._deletedClasses = value.deletedClasses;
      this._newClasses = value.newClasses;
      this._newSqliteClasses = value.newSqliteClasses;
      this._renamedClasses.internalValue = value.renamedClasses;
      this._transferredClasses.internalValue = value.transferredClasses;
    }
  }

  // deleted_classes - computed: false, optional: true, required: false
  private _deletedClasses?: string[]; 
  public get deletedClasses() {
    return this.getListAttribute('deleted_classes');
  }
  public set deletedClasses(value: string[]) {
    this._deletedClasses = value;
  }
  public resetDeletedClasses() {
    this._deletedClasses = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get deletedClassesInput() {
    return this._deletedClasses;
  }

  // new_classes - computed: false, optional: true, required: false
  private _newClasses?: string[]; 
  public get newClasses() {
    return this.getListAttribute('new_classes');
  }
  public set newClasses(value: string[]) {
    this._newClasses = value;
  }
  public resetNewClasses() {
    this._newClasses = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get newClassesInput() {
    return this._newClasses;
  }

  // new_sqlite_classes - computed: false, optional: true, required: false
  private _newSqliteClasses?: string[]; 
  public get newSqliteClasses() {
    return this.getListAttribute('new_sqlite_classes');
  }
  public set newSqliteClasses(value: string[]) {
    this._newSqliteClasses = value;
  }
  public resetNewSqliteClasses() {
    this._newSqliteClasses = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get newSqliteClassesInput() {
    return this._newSqliteClasses;
  }

  // renamed_classes - computed: false, optional: true, required: false
  private _renamedClasses = new WorkersScriptMigrationsStepsRenamedClassesList(this, "renamed_classes", false);
  public get renamedClasses() {
    return this._renamedClasses;
  }
  public putRenamedClasses(value: WorkersScriptMigrationsStepsRenamedClasses[] | cdktn.IResolvable) {
    this._renamedClasses.internalValue = value;
  }
  public resetRenamedClasses() {
    this._renamedClasses.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get renamedClassesInput() {
    return this._renamedClasses.internalValue;
  }

  // transferred_classes - computed: false, optional: true, required: false
  private _transferredClasses = new WorkersScriptMigrationsStepsTransferredClassesList(this, "transferred_classes", false);
  public get transferredClasses() {
    return this._transferredClasses;
  }
  public putTransferredClasses(value: WorkersScriptMigrationsStepsTransferredClasses[] | cdktn.IResolvable) {
    this._transferredClasses.internalValue = value;
  }
  public resetTransferredClasses() {
    this._transferredClasses.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get transferredClassesInput() {
    return this._transferredClasses.internalValue;
  }
}

export class WorkersScriptMigrationsStepsList extends cdktn.ComplexList {
  public internalValue? : WorkersScriptMigrationsSteps[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): WorkersScriptMigrationsStepsOutputReference {
    return new WorkersScriptMigrationsStepsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface WorkersScriptMigrationsTransferredClasses {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#from WorkersScript#from}
  */
  readonly from?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#from_script WorkersScript#from_script}
  */
  readonly fromScript?: string;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#to WorkersScript#to}
  */
  readonly to?: string;
}

export function workersScriptMigrationsTransferredClassesToTerraform(struct?: WorkersScriptMigrationsTransferredClasses | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    from: cdktn.stringToTerraform(struct!.from),
    from_script: cdktn.stringToTerraform(struct!.fromScript),
    to: cdktn.stringToTerraform(struct!.to),
  }
}


export function workersScriptMigrationsTransferredClassesToHclTerraform(struct?: WorkersScriptMigrationsTransferredClasses | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    from: {
      value: cdktn.stringToHclTerraform(struct!.from),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    from_script: {
      value: cdktn.stringToHclTerraform(struct!.fromScript),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    to: {
      value: cdktn.stringToHclTerraform(struct!.to),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptMigrationsTransferredClassesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): WorkersScriptMigrationsTransferredClasses | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._from !== undefined) {
      hasAnyValues = true;
      internalValueResult.from = this._from;
    }
    if (this._fromScript !== undefined) {
      hasAnyValues = true;
      internalValueResult.fromScript = this._fromScript;
    }
    if (this._to !== undefined) {
      hasAnyValues = true;
      internalValueResult.to = this._to;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptMigrationsTransferredClasses | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._from = undefined;
      this._fromScript = undefined;
      this._to = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._from = value.from;
      this._fromScript = value.fromScript;
      this._to = value.to;
    }
  }

  // from - computed: false, optional: true, required: false
  private _from?: string; 
  public get from() {
    return this.getStringAttribute('from');
  }
  public set from(value: string) {
    this._from = value;
  }
  public resetFrom() {
    this._from = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fromInput() {
    return this._from;
  }

  // from_script - computed: false, optional: true, required: false
  private _fromScript?: string; 
  public get fromScript() {
    return this.getStringAttribute('from_script');
  }
  public set fromScript(value: string) {
    this._fromScript = value;
  }
  public resetFromScript() {
    this._fromScript = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get fromScriptInput() {
    return this._fromScript;
  }

  // to - computed: false, optional: true, required: false
  private _to?: string; 
  public get to() {
    return this.getStringAttribute('to');
  }
  public set to(value: string) {
    this._to = value;
  }
  public resetTo() {
    this._to = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get toInput() {
    return this._to;
  }
}

export class WorkersScriptMigrationsTransferredClassesList extends cdktn.ComplexList {
  public internalValue? : WorkersScriptMigrationsTransferredClasses[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): WorkersScriptMigrationsTransferredClassesOutputReference {
    return new WorkersScriptMigrationsTransferredClassesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface WorkersScriptMigrations {
  /**
  * A list of classes to delete Durable Object namespaces from.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#deleted_classes WorkersScript#deleted_classes}
  */
  readonly deletedClasses?: string[];
  /**
  * A list of classes to create Durable Object namespaces from.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#new_classes WorkersScript#new_classes}
  */
  readonly newClasses?: string[];
  /**
  * A list of classes to create Durable Object namespaces with SQLite from.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#new_sqlite_classes WorkersScript#new_sqlite_classes}
  */
  readonly newSqliteClasses?: string[];
  /**
  * Tag to set as the latest migration tag.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#new_tag WorkersScript#new_tag}
  */
  readonly newTag?: string;
  /**
  * Tag used to verify against the latest migration tag for this Worker. If they don't match, the upload is rejected.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#old_tag WorkersScript#old_tag}
  */
  readonly oldTag?: string;
  /**
  * A list of classes with Durable Object namespaces that were renamed.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#renamed_classes WorkersScript#renamed_classes}
  */
  readonly renamedClasses?: WorkersScriptMigrationsRenamedClasses[] | cdktn.IResolvable;
  /**
  * Migrations to apply in order.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#steps WorkersScript#steps}
  */
  readonly steps?: WorkersScriptMigrationsSteps[] | cdktn.IResolvable;
  /**
  * A list of transfers for Durable Object namespaces from a different Worker and class to a class defined in this Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#transferred_classes WorkersScript#transferred_classes}
  */
  readonly transferredClasses?: WorkersScriptMigrationsTransferredClasses[] | cdktn.IResolvable;
}

export function workersScriptMigrationsToTerraform(struct?: WorkersScriptMigrations | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    deleted_classes: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.deletedClasses),
    new_classes: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.newClasses),
    new_sqlite_classes: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.newSqliteClasses),
    new_tag: cdktn.stringToTerraform(struct!.newTag),
    old_tag: cdktn.stringToTerraform(struct!.oldTag),
    renamed_classes: cdktn.listMapper(workersScriptMigrationsRenamedClassesToTerraform, false)(struct!.renamedClasses),
    steps: cdktn.listMapper(workersScriptMigrationsStepsToTerraform, false)(struct!.steps),
    transferred_classes: cdktn.listMapper(workersScriptMigrationsTransferredClassesToTerraform, false)(struct!.transferredClasses),
  }
}


export function workersScriptMigrationsToHclTerraform(struct?: WorkersScriptMigrations | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    deleted_classes: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.deletedClasses),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    new_classes: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.newClasses),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    new_sqlite_classes: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.newSqliteClasses),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    new_tag: {
      value: cdktn.stringToHclTerraform(struct!.newTag),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    old_tag: {
      value: cdktn.stringToHclTerraform(struct!.oldTag),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    renamed_classes: {
      value: cdktn.listMapperHcl(workersScriptMigrationsRenamedClassesToHclTerraform, false)(struct!.renamedClasses),
      isBlock: true,
      type: "list",
      storageClassType: "WorkersScriptMigrationsRenamedClassesList",
    },
    steps: {
      value: cdktn.listMapperHcl(workersScriptMigrationsStepsToHclTerraform, false)(struct!.steps),
      isBlock: true,
      type: "list",
      storageClassType: "WorkersScriptMigrationsStepsList",
    },
    transferred_classes: {
      value: cdktn.listMapperHcl(workersScriptMigrationsTransferredClassesToHclTerraform, false)(struct!.transferredClasses),
      isBlock: true,
      type: "list",
      storageClassType: "WorkersScriptMigrationsTransferredClassesList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptMigrationsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): WorkersScriptMigrations | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._deletedClasses !== undefined) {
      hasAnyValues = true;
      internalValueResult.deletedClasses = this._deletedClasses;
    }
    if (this._newClasses !== undefined) {
      hasAnyValues = true;
      internalValueResult.newClasses = this._newClasses;
    }
    if (this._newSqliteClasses !== undefined) {
      hasAnyValues = true;
      internalValueResult.newSqliteClasses = this._newSqliteClasses;
    }
    if (this._newTag !== undefined) {
      hasAnyValues = true;
      internalValueResult.newTag = this._newTag;
    }
    if (this._oldTag !== undefined) {
      hasAnyValues = true;
      internalValueResult.oldTag = this._oldTag;
    }
    if (this._renamedClasses?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.renamedClasses = this._renamedClasses?.internalValue;
    }
    if (this._steps?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.steps = this._steps?.internalValue;
    }
    if (this._transferredClasses?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.transferredClasses = this._transferredClasses?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptMigrations | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._deletedClasses = undefined;
      this._newClasses = undefined;
      this._newSqliteClasses = undefined;
      this._newTag = undefined;
      this._oldTag = undefined;
      this._renamedClasses.internalValue = undefined;
      this._steps.internalValue = undefined;
      this._transferredClasses.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._deletedClasses = value.deletedClasses;
      this._newClasses = value.newClasses;
      this._newSqliteClasses = value.newSqliteClasses;
      this._newTag = value.newTag;
      this._oldTag = value.oldTag;
      this._renamedClasses.internalValue = value.renamedClasses;
      this._steps.internalValue = value.steps;
      this._transferredClasses.internalValue = value.transferredClasses;
    }
  }

  // deleted_classes - computed: false, optional: true, required: false
  private _deletedClasses?: string[]; 
  public get deletedClasses() {
    return this.getListAttribute('deleted_classes');
  }
  public set deletedClasses(value: string[]) {
    this._deletedClasses = value;
  }
  public resetDeletedClasses() {
    this._deletedClasses = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get deletedClassesInput() {
    return this._deletedClasses;
  }

  // new_classes - computed: false, optional: true, required: false
  private _newClasses?: string[]; 
  public get newClasses() {
    return this.getListAttribute('new_classes');
  }
  public set newClasses(value: string[]) {
    this._newClasses = value;
  }
  public resetNewClasses() {
    this._newClasses = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get newClassesInput() {
    return this._newClasses;
  }

  // new_sqlite_classes - computed: false, optional: true, required: false
  private _newSqliteClasses?: string[]; 
  public get newSqliteClasses() {
    return this.getListAttribute('new_sqlite_classes');
  }
  public set newSqliteClasses(value: string[]) {
    this._newSqliteClasses = value;
  }
  public resetNewSqliteClasses() {
    this._newSqliteClasses = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get newSqliteClassesInput() {
    return this._newSqliteClasses;
  }

  // new_tag - computed: false, optional: true, required: false
  private _newTag?: string; 
  public get newTag() {
    return this.getStringAttribute('new_tag');
  }
  public set newTag(value: string) {
    this._newTag = value;
  }
  public resetNewTag() {
    this._newTag = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get newTagInput() {
    return this._newTag;
  }

  // old_tag - computed: false, optional: true, required: false
  private _oldTag?: string; 
  public get oldTag() {
    return this.getStringAttribute('old_tag');
  }
  public set oldTag(value: string) {
    this._oldTag = value;
  }
  public resetOldTag() {
    this._oldTag = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get oldTagInput() {
    return this._oldTag;
  }

  // renamed_classes - computed: false, optional: true, required: false
  private _renamedClasses = new WorkersScriptMigrationsRenamedClassesList(this, "renamed_classes", false);
  public get renamedClasses() {
    return this._renamedClasses;
  }
  public putRenamedClasses(value: WorkersScriptMigrationsRenamedClasses[] | cdktn.IResolvable) {
    this._renamedClasses.internalValue = value;
  }
  public resetRenamedClasses() {
    this._renamedClasses.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get renamedClassesInput() {
    return this._renamedClasses.internalValue;
  }

  // steps - computed: false, optional: true, required: false
  private _steps = new WorkersScriptMigrationsStepsList(this, "steps", false);
  public get steps() {
    return this._steps;
  }
  public putSteps(value: WorkersScriptMigrationsSteps[] | cdktn.IResolvable) {
    this._steps.internalValue = value;
  }
  public resetSteps() {
    this._steps.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get stepsInput() {
    return this._steps.internalValue;
  }

  // transferred_classes - computed: false, optional: true, required: false
  private _transferredClasses = new WorkersScriptMigrationsTransferredClassesList(this, "transferred_classes", false);
  public get transferredClasses() {
    return this._transferredClasses;
  }
  public putTransferredClasses(value: WorkersScriptMigrationsTransferredClasses[] | cdktn.IResolvable) {
    this._transferredClasses.internalValue = value;
  }
  public resetTransferredClasses() {
    this._transferredClasses.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get transferredClassesInput() {
    return this._transferredClasses.internalValue;
  }
}
export interface WorkersScriptNamedHandlers {
}

export function workersScriptNamedHandlersToTerraform(struct?: WorkersScriptNamedHandlers): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function workersScriptNamedHandlersToHclTerraform(struct?: WorkersScriptNamedHandlers): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class WorkersScriptNamedHandlersOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): WorkersScriptNamedHandlers | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptNamedHandlers | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // handlers - computed: true, optional: false, required: false
  public get handlers() {
    return this.getListAttribute('handlers');
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }
}

export class WorkersScriptNamedHandlersList extends cdktn.ComplexList {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): WorkersScriptNamedHandlersOutputReference {
    return new WorkersScriptNamedHandlersOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface WorkersScriptObservabilityAgents {
  /**
  * Whether Agents observability is enabled for the Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#enabled WorkersScript#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
  /**
  * The sampling rate for Agents observability. From 0 to 1 (1 = 100%, 0.1 = 10%). Defaults to the root head_sampling_rate.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#head_sampling_rate WorkersScript#head_sampling_rate}
  */
  readonly headSamplingRate?: number;
  /**
  * Whether Agents observability data is persisted for the Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#persist WorkersScript#persist}
  */
  readonly persist?: boolean | cdktn.IResolvable;
}

export function workersScriptObservabilityAgentsToTerraform(struct?: WorkersScriptObservabilityAgents | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
    head_sampling_rate: cdktn.numberToTerraform(struct!.headSamplingRate),
    persist: cdktn.booleanToTerraform(struct!.persist),
  }
}


export function workersScriptObservabilityAgentsToHclTerraform(struct?: WorkersScriptObservabilityAgents | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    enabled: {
      value: cdktn.booleanToHclTerraform(struct!.enabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    head_sampling_rate: {
      value: cdktn.numberToHclTerraform(struct!.headSamplingRate),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    persist: {
      value: cdktn.booleanToHclTerraform(struct!.persist),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptObservabilityAgentsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): WorkersScriptObservabilityAgents | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    if (this._headSamplingRate !== undefined) {
      hasAnyValues = true;
      internalValueResult.headSamplingRate = this._headSamplingRate;
    }
    if (this._persist !== undefined) {
      hasAnyValues = true;
      internalValueResult.persist = this._persist;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptObservabilityAgents | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._enabled = undefined;
      this._headSamplingRate = undefined;
      this._persist = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._enabled = value.enabled;
      this._headSamplingRate = value.headSamplingRate;
      this._persist = value.persist;
    }
  }

  // enabled - computed: false, optional: true, required: false
  private _enabled?: boolean | cdktn.IResolvable; 
  public get enabled() {
    return this.getBooleanAttribute('enabled');
  }
  public set enabled(value: boolean | cdktn.IResolvable) {
    this._enabled = value;
  }
  public resetEnabled() {
    this._enabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get enabledInput() {
    return this._enabled;
  }

  // head_sampling_rate - computed: false, optional: true, required: false
  private _headSamplingRate?: number; 
  public get headSamplingRate() {
    return this.getNumberAttribute('head_sampling_rate');
  }
  public set headSamplingRate(value: number) {
    this._headSamplingRate = value;
  }
  public resetHeadSamplingRate() {
    this._headSamplingRate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get headSamplingRateInput() {
    return this._headSamplingRate;
  }

  // persist - computed: true, optional: true, required: false
  private _persist?: boolean | cdktn.IResolvable; 
  public get persist() {
    return this.getBooleanAttribute('persist');
  }
  public set persist(value: boolean | cdktn.IResolvable) {
    this._persist = value;
  }
  public resetPersist() {
    this._persist = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get persistInput() {
    return this._persist;
  }
}
export interface WorkersScriptObservabilityIssues {
  /**
  * Whether real-time Issues are enabled for the Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#enabled WorkersScript#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
}

export function workersScriptObservabilityIssuesToTerraform(struct?: WorkersScriptObservabilityIssues | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    enabled: cdktn.booleanToTerraform(struct!.enabled),
  }
}


export function workersScriptObservabilityIssuesToHclTerraform(struct?: WorkersScriptObservabilityIssues | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    enabled: {
      value: cdktn.booleanToHclTerraform(struct!.enabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptObservabilityIssuesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): WorkersScriptObservabilityIssues | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptObservabilityIssues | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._enabled = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._enabled = value.enabled;
    }
  }

  // enabled - computed: false, optional: true, required: false
  private _enabled?: boolean | cdktn.IResolvable; 
  public get enabled() {
    return this.getBooleanAttribute('enabled');
  }
  public set enabled(value: boolean | cdktn.IResolvable) {
    this._enabled = value;
  }
  public resetEnabled() {
    this._enabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get enabledInput() {
    return this._enabled;
  }
}
export interface WorkersScriptObservabilityLogs {
  /**
  * A list of destinations where logs will be exported to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#destinations WorkersScript#destinations}
  */
  readonly destinations?: string[];
  /**
  * Whether logs are enabled for the Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#enabled WorkersScript#enabled}
  */
  readonly enabled: boolean | cdktn.IResolvable;
  /**
  * The sampling rate for logs. From 0 to 1 (1 = 100%, 0.1 = 10%). Default is 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#head_sampling_rate WorkersScript#head_sampling_rate}
  */
  readonly headSamplingRate?: number;
  /**
  * Whether [invocation logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/#invocation-logs) are enabled for the Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#invocation_logs WorkersScript#invocation_logs}
  */
  readonly invocationLogs: boolean | cdktn.IResolvable;
  /**
  * Whether log persistence is enabled for the Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#persist WorkersScript#persist}
  */
  readonly persist?: boolean | cdktn.IResolvable;
}

export function workersScriptObservabilityLogsToTerraform(struct?: WorkersScriptObservabilityLogs | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    destinations: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.destinations),
    enabled: cdktn.booleanToTerraform(struct!.enabled),
    head_sampling_rate: cdktn.numberToTerraform(struct!.headSamplingRate),
    invocation_logs: cdktn.booleanToTerraform(struct!.invocationLogs),
    persist: cdktn.booleanToTerraform(struct!.persist),
  }
}


export function workersScriptObservabilityLogsToHclTerraform(struct?: WorkersScriptObservabilityLogs | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    destinations: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.destinations),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    enabled: {
      value: cdktn.booleanToHclTerraform(struct!.enabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    head_sampling_rate: {
      value: cdktn.numberToHclTerraform(struct!.headSamplingRate),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    invocation_logs: {
      value: cdktn.booleanToHclTerraform(struct!.invocationLogs),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    persist: {
      value: cdktn.booleanToHclTerraform(struct!.persist),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptObservabilityLogsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): WorkersScriptObservabilityLogs | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._destinations !== undefined) {
      hasAnyValues = true;
      internalValueResult.destinations = this._destinations;
    }
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    if (this._headSamplingRate !== undefined) {
      hasAnyValues = true;
      internalValueResult.headSamplingRate = this._headSamplingRate;
    }
    if (this._invocationLogs !== undefined) {
      hasAnyValues = true;
      internalValueResult.invocationLogs = this._invocationLogs;
    }
    if (this._persist !== undefined) {
      hasAnyValues = true;
      internalValueResult.persist = this._persist;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptObservabilityLogs | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._destinations = undefined;
      this._enabled = undefined;
      this._headSamplingRate = undefined;
      this._invocationLogs = undefined;
      this._persist = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._destinations = value.destinations;
      this._enabled = value.enabled;
      this._headSamplingRate = value.headSamplingRate;
      this._invocationLogs = value.invocationLogs;
      this._persist = value.persist;
    }
  }

  // destinations - computed: false, optional: true, required: false
  private _destinations?: string[]; 
  public get destinations() {
    return this.getListAttribute('destinations');
  }
  public set destinations(value: string[]) {
    this._destinations = value;
  }
  public resetDestinations() {
    this._destinations = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get destinationsInput() {
    return this._destinations;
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

  // head_sampling_rate - computed: false, optional: true, required: false
  private _headSamplingRate?: number; 
  public get headSamplingRate() {
    return this.getNumberAttribute('head_sampling_rate');
  }
  public set headSamplingRate(value: number) {
    this._headSamplingRate = value;
  }
  public resetHeadSamplingRate() {
    this._headSamplingRate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get headSamplingRateInput() {
    return this._headSamplingRate;
  }

  // invocation_logs - computed: false, optional: false, required: true
  private _invocationLogs?: boolean | cdktn.IResolvable; 
  public get invocationLogs() {
    return this.getBooleanAttribute('invocation_logs');
  }
  public set invocationLogs(value: boolean | cdktn.IResolvable) {
    this._invocationLogs = value;
  }
  // Temporarily expose input value. Use with caution.
  public get invocationLogsInput() {
    return this._invocationLogs;
  }

  // persist - computed: true, optional: true, required: false
  private _persist?: boolean | cdktn.IResolvable; 
  public get persist() {
    return this.getBooleanAttribute('persist');
  }
  public set persist(value: boolean | cdktn.IResolvable) {
    this._persist = value;
  }
  public resetPersist() {
    this._persist = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get persistInput() {
    return this._persist;
  }
}
export interface WorkersScriptObservabilityTraces {
  /**
  * A list of destinations where traces will be exported to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#destinations WorkersScript#destinations}
  */
  readonly destinations?: string[];
  /**
  * Whether traces are enabled for the Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#enabled WorkersScript#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
  /**
  * The sampling rate for traces. From 0 to 1 (1 = 100%, 0.1 = 10%). Default is 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#head_sampling_rate WorkersScript#head_sampling_rate}
  */
  readonly headSamplingRate?: number;
  /**
  * Whether trace persistence is enabled for the Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#persist WorkersScript#persist}
  */
  readonly persist?: boolean | cdktn.IResolvable;
  /**
  * Controls how inbound trace context (traceparent/tracestate) headers on incoming requests are handled. "authenticated" (default) honors inbound trace context only when accompanied by a valid trace auth token. "accept" unconditionally accepts inbound trace context. Requires the trace propagation feature to be enabled.
  * Available values: "authenticated", "accept".
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#propagation_policy WorkersScript#propagation_policy}
  */
  readonly propagationPolicy?: string;
}

export function workersScriptObservabilityTracesToTerraform(struct?: WorkersScriptObservabilityTraces | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    destinations: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.destinations),
    enabled: cdktn.booleanToTerraform(struct!.enabled),
    head_sampling_rate: cdktn.numberToTerraform(struct!.headSamplingRate),
    persist: cdktn.booleanToTerraform(struct!.persist),
    propagation_policy: cdktn.stringToTerraform(struct!.propagationPolicy),
  }
}


export function workersScriptObservabilityTracesToHclTerraform(struct?: WorkersScriptObservabilityTraces | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    destinations: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.destinations),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    enabled: {
      value: cdktn.booleanToHclTerraform(struct!.enabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    head_sampling_rate: {
      value: cdktn.numberToHclTerraform(struct!.headSamplingRate),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    persist: {
      value: cdktn.booleanToHclTerraform(struct!.persist),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    propagation_policy: {
      value: cdktn.stringToHclTerraform(struct!.propagationPolicy),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptObservabilityTracesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): WorkersScriptObservabilityTraces | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._destinations !== undefined) {
      hasAnyValues = true;
      internalValueResult.destinations = this._destinations;
    }
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    if (this._headSamplingRate !== undefined) {
      hasAnyValues = true;
      internalValueResult.headSamplingRate = this._headSamplingRate;
    }
    if (this._persist !== undefined) {
      hasAnyValues = true;
      internalValueResult.persist = this._persist;
    }
    if (this._propagationPolicy !== undefined) {
      hasAnyValues = true;
      internalValueResult.propagationPolicy = this._propagationPolicy;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptObservabilityTraces | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._destinations = undefined;
      this._enabled = undefined;
      this._headSamplingRate = undefined;
      this._persist = undefined;
      this._propagationPolicy = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._destinations = value.destinations;
      this._enabled = value.enabled;
      this._headSamplingRate = value.headSamplingRate;
      this._persist = value.persist;
      this._propagationPolicy = value.propagationPolicy;
    }
  }

  // destinations - computed: false, optional: true, required: false
  private _destinations?: string[]; 
  public get destinations() {
    return this.getListAttribute('destinations');
  }
  public set destinations(value: string[]) {
    this._destinations = value;
  }
  public resetDestinations() {
    this._destinations = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get destinationsInput() {
    return this._destinations;
  }

  // enabled - computed: false, optional: true, required: false
  private _enabled?: boolean | cdktn.IResolvable; 
  public get enabled() {
    return this.getBooleanAttribute('enabled');
  }
  public set enabled(value: boolean | cdktn.IResolvable) {
    this._enabled = value;
  }
  public resetEnabled() {
    this._enabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get enabledInput() {
    return this._enabled;
  }

  // head_sampling_rate - computed: false, optional: true, required: false
  private _headSamplingRate?: number; 
  public get headSamplingRate() {
    return this.getNumberAttribute('head_sampling_rate');
  }
  public set headSamplingRate(value: number) {
    this._headSamplingRate = value;
  }
  public resetHeadSamplingRate() {
    this._headSamplingRate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get headSamplingRateInput() {
    return this._headSamplingRate;
  }

  // persist - computed: true, optional: true, required: false
  private _persist?: boolean | cdktn.IResolvable; 
  public get persist() {
    return this.getBooleanAttribute('persist');
  }
  public set persist(value: boolean | cdktn.IResolvable) {
    this._persist = value;
  }
  public resetPersist() {
    this._persist = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get persistInput() {
    return this._persist;
  }

  // propagation_policy - computed: true, optional: true, required: false
  private _propagationPolicy?: string; 
  public get propagationPolicy() {
    return this.getStringAttribute('propagation_policy');
  }
  public set propagationPolicy(value: string) {
    this._propagationPolicy = value;
  }
  public resetPropagationPolicy() {
    this._propagationPolicy = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get propagationPolicyInput() {
    return this._propagationPolicy;
  }
}
export interface WorkersScriptObservability {
  /**
  * Agents observability settings for the Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#agents WorkersScript#agents}
  */
  readonly agents?: WorkersScriptObservabilityAgents;
  /**
  * Whether observability is enabled for the Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#enabled WorkersScript#enabled}
  */
  readonly enabled: boolean | cdktn.IResolvable;
  /**
  * The sampling rate for incoming requests. From 0 to 1 (1 = 100%, 0.1 = 10%). Default is 1.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#head_sampling_rate WorkersScript#head_sampling_rate}
  */
  readonly headSamplingRate?: number;
  /**
  * Real-time Issues settings for the Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#issues WorkersScript#issues}
  */
  readonly issues?: WorkersScriptObservabilityIssues;
  /**
  * Log settings for the Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#logs WorkersScript#logs}
  */
  readonly logs?: WorkersScriptObservabilityLogs;
  /**
  * Whether query strings are removed from request URLs in logs and traces.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#redact_query_string WorkersScript#redact_query_string}
  */
  readonly redactQueryString?: boolean | cdktn.IResolvable;
  /**
  * Trace settings for the Worker.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#traces WorkersScript#traces}
  */
  readonly traces?: WorkersScriptObservabilityTraces;
}

export function workersScriptObservabilityToTerraform(struct?: WorkersScriptObservability | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    agents: workersScriptObservabilityAgentsToTerraform(struct!.agents),
    enabled: cdktn.booleanToTerraform(struct!.enabled),
    head_sampling_rate: cdktn.numberToTerraform(struct!.headSamplingRate),
    issues: workersScriptObservabilityIssuesToTerraform(struct!.issues),
    logs: workersScriptObservabilityLogsToTerraform(struct!.logs),
    redact_query_string: cdktn.booleanToTerraform(struct!.redactQueryString),
    traces: workersScriptObservabilityTracesToTerraform(struct!.traces),
  }
}


export function workersScriptObservabilityToHclTerraform(struct?: WorkersScriptObservability | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    agents: {
      value: workersScriptObservabilityAgentsToHclTerraform(struct!.agents),
      isBlock: true,
      type: "struct",
      storageClassType: "WorkersScriptObservabilityAgents",
    },
    enabled: {
      value: cdktn.booleanToHclTerraform(struct!.enabled),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    head_sampling_rate: {
      value: cdktn.numberToHclTerraform(struct!.headSamplingRate),
      isBlock: false,
      type: "simple",
      storageClassType: "number",
    },
    issues: {
      value: workersScriptObservabilityIssuesToHclTerraform(struct!.issues),
      isBlock: true,
      type: "struct",
      storageClassType: "WorkersScriptObservabilityIssues",
    },
    logs: {
      value: workersScriptObservabilityLogsToHclTerraform(struct!.logs),
      isBlock: true,
      type: "struct",
      storageClassType: "WorkersScriptObservabilityLogs",
    },
    redact_query_string: {
      value: cdktn.booleanToHclTerraform(struct!.redactQueryString),
      isBlock: false,
      type: "simple",
      storageClassType: "boolean",
    },
    traces: {
      value: workersScriptObservabilityTracesToHclTerraform(struct!.traces),
      isBlock: true,
      type: "struct",
      storageClassType: "WorkersScriptObservabilityTraces",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptObservabilityOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): WorkersScriptObservability | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._agents?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.agents = this._agents?.internalValue;
    }
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    if (this._headSamplingRate !== undefined) {
      hasAnyValues = true;
      internalValueResult.headSamplingRate = this._headSamplingRate;
    }
    if (this._issues?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.issues = this._issues?.internalValue;
    }
    if (this._logs?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.logs = this._logs?.internalValue;
    }
    if (this._redactQueryString !== undefined) {
      hasAnyValues = true;
      internalValueResult.redactQueryString = this._redactQueryString;
    }
    if (this._traces?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.traces = this._traces?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptObservability | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._agents.internalValue = undefined;
      this._enabled = undefined;
      this._headSamplingRate = undefined;
      this._issues.internalValue = undefined;
      this._logs.internalValue = undefined;
      this._redactQueryString = undefined;
      this._traces.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._agents.internalValue = value.agents;
      this._enabled = value.enabled;
      this._headSamplingRate = value.headSamplingRate;
      this._issues.internalValue = value.issues;
      this._logs.internalValue = value.logs;
      this._redactQueryString = value.redactQueryString;
      this._traces.internalValue = value.traces;
    }
  }

  // agents - computed: false, optional: true, required: false
  private _agents = new WorkersScriptObservabilityAgentsOutputReference(this, "agents");
  public get agents() {
    return this._agents;
  }
  public putAgents(value: WorkersScriptObservabilityAgents) {
    this._agents.internalValue = value;
  }
  public resetAgents() {
    this._agents.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get agentsInput() {
    return this._agents.internalValue;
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

  // head_sampling_rate - computed: false, optional: true, required: false
  private _headSamplingRate?: number; 
  public get headSamplingRate() {
    return this.getNumberAttribute('head_sampling_rate');
  }
  public set headSamplingRate(value: number) {
    this._headSamplingRate = value;
  }
  public resetHeadSamplingRate() {
    this._headSamplingRate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get headSamplingRateInput() {
    return this._headSamplingRate;
  }

  // issues - computed: false, optional: true, required: false
  private _issues = new WorkersScriptObservabilityIssuesOutputReference(this, "issues");
  public get issues() {
    return this._issues;
  }
  public putIssues(value: WorkersScriptObservabilityIssues) {
    this._issues.internalValue = value;
  }
  public resetIssues() {
    this._issues.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get issuesInput() {
    return this._issues.internalValue;
  }

  // logs - computed: false, optional: true, required: false
  private _logs = new WorkersScriptObservabilityLogsOutputReference(this, "logs");
  public get logs() {
    return this._logs;
  }
  public putLogs(value: WorkersScriptObservabilityLogs) {
    this._logs.internalValue = value;
  }
  public resetLogs() {
    this._logs.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get logsInput() {
    return this._logs.internalValue;
  }

  // redact_query_string - computed: true, optional: true, required: false
  private _redactQueryString?: boolean | cdktn.IResolvable; 
  public get redactQueryString() {
    return this.getBooleanAttribute('redact_query_string');
  }
  public set redactQueryString(value: boolean | cdktn.IResolvable) {
    this._redactQueryString = value;
  }
  public resetRedactQueryString() {
    this._redactQueryString = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get redactQueryStringInput() {
    return this._redactQueryString;
  }

  // traces - computed: false, optional: true, required: false
  private _traces = new WorkersScriptObservabilityTracesOutputReference(this, "traces");
  public get traces() {
    return this._traces;
  }
  public putTraces(value: WorkersScriptObservabilityTraces) {
    this._traces.internalValue = value;
  }
  public resetTraces() {
    this._traces.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tracesInput() {
    return this._traces.internalValue;
  }
}
export interface WorkersScriptPackageDependencies {
  /**
  * The exact version that was resolved and installed by the package manager.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#installed_version WorkersScript#installed_version}
  */
  readonly installedVersion: string;
  /**
  * The npm package name.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#name WorkersScript#name}
  */
  readonly name: string;
  /**
  * The version constraint as written in package.json.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#package_json_version WorkersScript#package_json_version}
  */
  readonly packageJsonVersion: string;
}

export function workersScriptPackageDependenciesToTerraform(struct?: WorkersScriptPackageDependencies | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    installed_version: cdktn.stringToTerraform(struct!.installedVersion),
    name: cdktn.stringToTerraform(struct!.name),
    package_json_version: cdktn.stringToTerraform(struct!.packageJsonVersion),
  }
}


export function workersScriptPackageDependenciesToHclTerraform(struct?: WorkersScriptPackageDependencies | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    installed_version: {
      value: cdktn.stringToHclTerraform(struct!.installedVersion),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    name: {
      value: cdktn.stringToHclTerraform(struct!.name),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    package_json_version: {
      value: cdktn.stringToHclTerraform(struct!.packageJsonVersion),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptPackageDependenciesOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): WorkersScriptPackageDependencies | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._installedVersion !== undefined) {
      hasAnyValues = true;
      internalValueResult.installedVersion = this._installedVersion;
    }
    if (this._name !== undefined) {
      hasAnyValues = true;
      internalValueResult.name = this._name;
    }
    if (this._packageJsonVersion !== undefined) {
      hasAnyValues = true;
      internalValueResult.packageJsonVersion = this._packageJsonVersion;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptPackageDependencies | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._installedVersion = undefined;
      this._name = undefined;
      this._packageJsonVersion = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._installedVersion = value.installedVersion;
      this._name = value.name;
      this._packageJsonVersion = value.packageJsonVersion;
    }
  }

  // installed_version - computed: false, optional: false, required: true
  private _installedVersion?: string; 
  public get installedVersion() {
    return this.getStringAttribute('installed_version');
  }
  public set installedVersion(value: string) {
    this._installedVersion = value;
  }
  // Temporarily expose input value. Use with caution.
  public get installedVersionInput() {
    return this._installedVersion;
  }

  // name - computed: false, optional: false, required: true
  private _name?: string; 
  public get name() {
    return this.getStringAttribute('name');
  }
  public set name(value: string) {
    this._name = value;
  }
  // Temporarily expose input value. Use with caution.
  public get nameInput() {
    return this._name;
  }

  // package_json_version - computed: false, optional: false, required: true
  private _packageJsonVersion?: string; 
  public get packageJsonVersion() {
    return this.getStringAttribute('package_json_version');
  }
  public set packageJsonVersion(value: string) {
    this._packageJsonVersion = value;
  }
  // Temporarily expose input value. Use with caution.
  public get packageJsonVersionInput() {
    return this._packageJsonVersion;
  }
}

export class WorkersScriptPackageDependenciesList extends cdktn.ComplexList {
  public internalValue? : WorkersScriptPackageDependencies[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): WorkersScriptPackageDependenciesOutputReference {
    return new WorkersScriptPackageDependenciesOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface WorkersScriptPlacementTarget {
  /**
  * TCP host:port for targeted placement.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#host WorkersScript#host}
  */
  readonly host?: string;
  /**
  * HTTP hostname for targeted placement.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#hostname WorkersScript#hostname}
  */
  readonly hostname?: string;
  /**
  * Cloud region in format 'provider:region'.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#region WorkersScript#region}
  */
  readonly region?: string;
}

export function workersScriptPlacementTargetToTerraform(struct?: WorkersScriptPlacementTarget | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    host: cdktn.stringToTerraform(struct!.host),
    hostname: cdktn.stringToTerraform(struct!.hostname),
    region: cdktn.stringToTerraform(struct!.region),
  }
}


export function workersScriptPlacementTargetToHclTerraform(struct?: WorkersScriptPlacementTarget | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    host: {
      value: cdktn.stringToHclTerraform(struct!.host),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    hostname: {
      value: cdktn.stringToHclTerraform(struct!.hostname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    region: {
      value: cdktn.stringToHclTerraform(struct!.region),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptPlacementTargetOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): WorkersScriptPlacementTarget | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._host !== undefined) {
      hasAnyValues = true;
      internalValueResult.host = this._host;
    }
    if (this._hostname !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostname = this._hostname;
    }
    if (this._region !== undefined) {
      hasAnyValues = true;
      internalValueResult.region = this._region;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptPlacementTarget | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._host = undefined;
      this._hostname = undefined;
      this._region = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._host = value.host;
      this._hostname = value.hostname;
      this._region = value.region;
    }
  }

  // host - computed: true, optional: true, required: false
  private _host?: string; 
  public get host() {
    return this.getStringAttribute('host');
  }
  public set host(value: string) {
    this._host = value;
  }
  public resetHost() {
    this._host = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostInput() {
    return this._host;
  }

  // hostname - computed: true, optional: true, required: false
  private _hostname?: string; 
  public get hostname() {
    return this.getStringAttribute('hostname');
  }
  public set hostname(value: string) {
    this._hostname = value;
  }
  public resetHostname() {
    this._hostname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostnameInput() {
    return this._hostname;
  }

  // region - computed: true, optional: true, required: false
  private _region?: string; 
  public get region() {
    return this.getStringAttribute('region');
  }
  public set region(value: string) {
    this._region = value;
  }
  public resetRegion() {
    this._region = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get regionInput() {
    return this._region;
  }
}

export class WorkersScriptPlacementTargetList extends cdktn.ComplexList {
  public internalValue? : WorkersScriptPlacementTarget[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): WorkersScriptPlacementTargetOutputReference {
    return new WorkersScriptPlacementTargetOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface WorkersScriptPlacement {
  /**
  * Not supported: setting it fails validation. Use mode='targeted' and target = [{ host = "db.example.com:5432" }] instead.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#host WorkersScript#host}
  */
  readonly host?: string;
  /**
  * Not supported: setting it fails validation. Use mode='targeted' and target = [{ hostname = "api.example.com" }] instead.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#hostname WorkersScript#hostname}
  */
  readonly hostname?: string;
  /**
  * Placement mode. "smart" enables [Smart Placement](https://developers.cloudflare.com/workers/configuration/smart-placement). "targeted" runs the Worker near the one entry in target, which is required.
  * Available values: "smart", "targeted".
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#mode WorkersScript#mode}
  */
  readonly mode?: string;
  /**
  * Not supported: setting it fails validation. Use mode='targeted' and target = [{ region = "aws:us-east-1" }] instead.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#region WorkersScript#region}
  */
  readonly region?: string;
  /**
  * Array of placement targets (currently limited to single target). Requires mode='targeted'.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#target WorkersScript#target}
  */
  readonly target?: WorkersScriptPlacementTarget[] | cdktn.IResolvable;
}

export function workersScriptPlacementToTerraform(struct?: WorkersScriptPlacement | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    host: cdktn.stringToTerraform(struct!.host),
    hostname: cdktn.stringToTerraform(struct!.hostname),
    mode: cdktn.stringToTerraform(struct!.mode),
    region: cdktn.stringToTerraform(struct!.region),
    target: cdktn.listMapper(workersScriptPlacementTargetToTerraform, false)(struct!.target),
  }
}


export function workersScriptPlacementToHclTerraform(struct?: WorkersScriptPlacement | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    host: {
      value: cdktn.stringToHclTerraform(struct!.host),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    hostname: {
      value: cdktn.stringToHclTerraform(struct!.hostname),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    mode: {
      value: cdktn.stringToHclTerraform(struct!.mode),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    region: {
      value: cdktn.stringToHclTerraform(struct!.region),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    target: {
      value: cdktn.listMapperHcl(workersScriptPlacementTargetToHclTerraform, false)(struct!.target),
      isBlock: true,
      type: "list",
      storageClassType: "WorkersScriptPlacementTargetList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptPlacementOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): WorkersScriptPlacement | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._host !== undefined) {
      hasAnyValues = true;
      internalValueResult.host = this._host;
    }
    if (this._hostname !== undefined) {
      hasAnyValues = true;
      internalValueResult.hostname = this._hostname;
    }
    if (this._mode !== undefined) {
      hasAnyValues = true;
      internalValueResult.mode = this._mode;
    }
    if (this._region !== undefined) {
      hasAnyValues = true;
      internalValueResult.region = this._region;
    }
    if (this._target?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.target = this._target?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptPlacement | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._host = undefined;
      this._hostname = undefined;
      this._mode = undefined;
      this._region = undefined;
      this._target.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._host = value.host;
      this._hostname = value.hostname;
      this._mode = value.mode;
      this._region = value.region;
      this._target.internalValue = value.target;
    }
  }

  // host - computed: true, optional: true, required: false
  private _host?: string; 
  public get host() {
    return this.getStringAttribute('host');
  }
  public set host(value: string) {
    this._host = value;
  }
  public resetHost() {
    this._host = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostInput() {
    return this._host;
  }

  // hostname - computed: true, optional: true, required: false
  private _hostname?: string; 
  public get hostname() {
    return this.getStringAttribute('hostname');
  }
  public set hostname(value: string) {
    this._hostname = value;
  }
  public resetHostname() {
    this._hostname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get hostnameInput() {
    return this._hostname;
  }

  // last_analyzed_at - computed: true, optional: false, required: false
  public get lastAnalyzedAt() {
    return this.getStringAttribute('last_analyzed_at');
  }

  // mode - computed: true, optional: true, required: false
  private _mode?: string; 
  public get mode() {
    return this.getStringAttribute('mode');
  }
  public set mode(value: string) {
    this._mode = value;
  }
  public resetMode() {
    this._mode = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get modeInput() {
    return this._mode;
  }

  // region - computed: true, optional: true, required: false
  private _region?: string; 
  public get region() {
    return this.getStringAttribute('region');
  }
  public set region(value: string) {
    this._region = value;
  }
  public resetRegion() {
    this._region = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get regionInput() {
    return this._region;
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }

  // target - computed: true, optional: true, required: false
  private _target = new WorkersScriptPlacementTargetList(this, "target", false);
  public get target() {
    return this._target;
  }
  public putTarget(value: WorkersScriptPlacementTarget[] | cdktn.IResolvable) {
    this._target.internalValue = value;
  }
  public resetTarget() {
    this._target.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get targetInput() {
    return this._target.internalValue;
  }
}
export interface WorkersScriptTailConsumers {
  /**
  * Optional environment if the Worker utilizes one.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#environment WorkersScript#environment}
  */
  readonly environment?: string;
  /**
  * Optional dispatch namespace the script belongs to.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#namespace WorkersScript#namespace}
  */
  readonly namespace?: string;
  /**
  * Name of Worker that is to be the consumer.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#service WorkersScript#service}
  */
  readonly service: string;
}

export function workersScriptTailConsumersToTerraform(struct?: WorkersScriptTailConsumers | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    environment: cdktn.stringToTerraform(struct!.environment),
    namespace: cdktn.stringToTerraform(struct!.namespace),
    service: cdktn.stringToTerraform(struct!.service),
  }
}


export function workersScriptTailConsumersToHclTerraform(struct?: WorkersScriptTailConsumers | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    environment: {
      value: cdktn.stringToHclTerraform(struct!.environment),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    namespace: {
      value: cdktn.stringToHclTerraform(struct!.namespace),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
    service: {
      value: cdktn.stringToHclTerraform(struct!.service),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class WorkersScriptTailConsumersOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): WorkersScriptTailConsumers | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._environment !== undefined) {
      hasAnyValues = true;
      internalValueResult.environment = this._environment;
    }
    if (this._namespace !== undefined) {
      hasAnyValues = true;
      internalValueResult.namespace = this._namespace;
    }
    if (this._service !== undefined) {
      hasAnyValues = true;
      internalValueResult.service = this._service;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: WorkersScriptTailConsumers | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._environment = undefined;
      this._namespace = undefined;
      this._service = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._environment = value.environment;
      this._namespace = value.namespace;
      this._service = value.service;
    }
  }

  // environment - computed: true, optional: true, required: false
  private _environment?: string; 
  public get environment() {
    return this.getStringAttribute('environment');
  }
  public set environment(value: string) {
    this._environment = value;
  }
  public resetEnvironment() {
    this._environment = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get environmentInput() {
    return this._environment;
  }

  // namespace - computed: true, optional: true, required: false
  private _namespace?: string; 
  public get namespace() {
    return this.getStringAttribute('namespace');
  }
  public set namespace(value: string) {
    this._namespace = value;
  }
  public resetNamespace() {
    this._namespace = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get namespaceInput() {
    return this._namespace;
  }

  // service - computed: true, optional: false, required: true
  private _service?: string; 
  public get service() {
    return this.getStringAttribute('service');
  }
  public set service(value: string) {
    this._service = value;
  }
  // Temporarily expose input value. Use with caution.
  public get serviceInput() {
    return this._service;
  }
}

export class WorkersScriptTailConsumersList extends cdktn.ComplexList {
  public internalValue? : WorkersScriptTailConsumers[] | cdktn.IResolvable

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): WorkersScriptTailConsumersOutputReference {
    return new WorkersScriptTailConsumersOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script cloudflare_workers_script}
*/
export class WorkersScript extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "cloudflare_workers_script";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a WorkersScript resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the WorkersScript to import
  * @param importFromId The id of the existing WorkersScript that should be imported. Refer to the {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the WorkersScript to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "cloudflare_workers_script", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/workers_script cloudflare_workers_script} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options WorkersScriptConfig
  */
  public constructor(scope: Construct, id: string, config: WorkersScriptConfig) {
    super(scope, id, {
      terraformResourceType: 'cloudflare_workers_script',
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
    this._accountId = config.accountId;
    this._annotations.internalValue = config.annotations;
    this._assets.internalValue = config.assets;
    this._bindings.internalValue = config.bindings;
    this._bindingsInherit = config.bindingsInherit;
    this._bodyPart = config.bodyPart;
    this._cacheOptions.internalValue = config.cacheOptions;
    this._codeUpdateStrategy.internalValue = config.codeUpdateStrategy;
    this._compatibilityDate = config.compatibilityDate;
    this._compatibilityFlags = config.compatibilityFlags;
    this._content = config.content;
    this._contentFile = config.contentFile;
    this._contentSha256 = config.contentSha256;
    this._contentType = config.contentType;
    this._exports.internalValue = config.exports;
    this._files.internalValue = config.files;
    this._force = config.force;
    this._keepAssets = config.keepAssets;
    this._keepBindings = config.keepBindings;
    this._limits.internalValue = config.limits;
    this._logpush = config.logpush;
    this._mainModule = config.mainModule;
    this._migrations.internalValue = config.migrations;
    this._observability.internalValue = config.observability;
    this._packageDependencies.internalValue = config.packageDependencies;
    this._placement.internalValue = config.placement;
    this._scriptName = config.scriptName;
    this._tailConsumers.internalValue = config.tailConsumers;
    this._usageModel = config.usageModel;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // account_id - computed: false, optional: false, required: true
  private _accountId?: string; 
  public get accountId() {
    return this.getStringAttribute('account_id');
  }
  public set accountId(value: string) {
    this._accountId = value;
  }
  // Temporarily expose input value. Use with caution.
  public get accountIdInput() {
    return this._accountId;
  }

  // annotations - computed: true, optional: true, required: false
  private _annotations = new WorkersScriptAnnotationsOutputReference(this, "annotations");
  public get annotations() {
    return this._annotations;
  }
  public putAnnotations(value: WorkersScriptAnnotations) {
    this._annotations.internalValue = value;
  }
  public resetAnnotations() {
    this._annotations.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get annotationsInput() {
    return this._annotations.internalValue;
  }

  // assets - computed: false, optional: true, required: false
  private _assets = new WorkersScriptAssetsOutputReference(this, "assets");
  public get assets() {
    return this._assets;
  }
  public putAssets(value: WorkersScriptAssets) {
    this._assets.internalValue = value;
  }
  public resetAssets() {
    this._assets.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get assetsInput() {
    return this._assets.internalValue;
  }

  // bindings - computed: true, optional: true, required: false
  private _bindings = new WorkersScriptBindingsList(this, "bindings", false);
  public get bindings() {
    return this._bindings;
  }
  public putBindings(value: WorkersScriptBindings[] | cdktn.IResolvable) {
    this._bindings.internalValue = value;
  }
  public resetBindings() {
    this._bindings.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bindingsInput() {
    return this._bindings.internalValue;
  }

  // bindings_inherit - computed: false, optional: true, required: false
  private _bindingsInherit?: string; 
  public get bindingsInherit() {
    return this.getStringAttribute('bindings_inherit');
  }
  public set bindingsInherit(value: string) {
    this._bindingsInherit = value;
  }
  public resetBindingsInherit() {
    this._bindingsInherit = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bindingsInheritInput() {
    return this._bindingsInherit;
  }

  // body_part - computed: true, optional: true, required: false
  private _bodyPart?: string; 
  public get bodyPart() {
    return this.getStringAttribute('body_part');
  }
  public set bodyPart(value: string) {
    this._bodyPart = value;
  }
  public resetBodyPart() {
    this._bodyPart = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get bodyPartInput() {
    return this._bodyPart;
  }

  // cache_options - computed: false, optional: true, required: false
  private _cacheOptions = new WorkersScriptCacheOptionsOutputReference(this, "cache_options");
  public get cacheOptions() {
    return this._cacheOptions;
  }
  public putCacheOptions(value: WorkersScriptCacheOptions) {
    this._cacheOptions.internalValue = value;
  }
  public resetCacheOptions() {
    this._cacheOptions.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get cacheOptionsInput() {
    return this._cacheOptions.internalValue;
  }

  // code_update_strategy - computed: false, optional: true, required: false
  private _codeUpdateStrategy = new WorkersScriptCodeUpdateStrategyOutputReference(this, "code_update_strategy");
  public get codeUpdateStrategy() {
    return this._codeUpdateStrategy;
  }
  public putCodeUpdateStrategy(value: WorkersScriptCodeUpdateStrategy) {
    this._codeUpdateStrategy.internalValue = value;
  }
  public resetCodeUpdateStrategy() {
    this._codeUpdateStrategy.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get codeUpdateStrategyInput() {
    return this._codeUpdateStrategy.internalValue;
  }

  // compatibility_date - computed: true, optional: true, required: false
  private _compatibilityDate?: string; 
  public get compatibilityDate() {
    return this.getStringAttribute('compatibility_date');
  }
  public set compatibilityDate(value: string) {
    this._compatibilityDate = value;
  }
  public resetCompatibilityDate() {
    this._compatibilityDate = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get compatibilityDateInput() {
    return this._compatibilityDate;
  }

  // compatibility_flags - computed: true, optional: true, required: false
  private _compatibilityFlags?: string[]; 
  public get compatibilityFlags() {
    return cdktn.Fn.tolist(this.getListAttribute('compatibility_flags'));
  }
  public set compatibilityFlags(value: string[]) {
    this._compatibilityFlags = value;
  }
  public resetCompatibilityFlags() {
    this._compatibilityFlags = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get compatibilityFlagsInput() {
    return this._compatibilityFlags;
  }

  // content - computed: false, optional: true, required: false
  private _content?: string; 
  public get content() {
    return this.getStringAttribute('content');
  }
  public set content(value: string) {
    this._content = value;
  }
  public resetContent() {
    this._content = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get contentInput() {
    return this._content;
  }

  // content_file - computed: false, optional: true, required: false
  private _contentFile?: string; 
  public get contentFile() {
    return this.getStringAttribute('content_file');
  }
  public set contentFile(value: string) {
    this._contentFile = value;
  }
  public resetContentFile() {
    this._contentFile = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get contentFileInput() {
    return this._contentFile;
  }

  // content_sha256 - computed: false, optional: true, required: false
  private _contentSha256?: string; 
  public get contentSha256() {
    return this.getStringAttribute('content_sha256');
  }
  public set contentSha256(value: string) {
    this._contentSha256 = value;
  }
  public resetContentSha256() {
    this._contentSha256 = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get contentSha256Input() {
    return this._contentSha256;
  }

  // content_type - computed: false, optional: true, required: false
  private _contentType?: string; 
  public get contentType() {
    return this.getStringAttribute('content_type');
  }
  public set contentType(value: string) {
    this._contentType = value;
  }
  public resetContentType() {
    this._contentType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get contentTypeInput() {
    return this._contentType;
  }

  // created_on - computed: true, optional: false, required: false
  public get createdOn() {
    return this.getStringAttribute('created_on');
  }

  // etag - computed: true, optional: false, required: false
  public get etag() {
    return this.getStringAttribute('etag');
  }

  // exports - computed: false, optional: true, required: false
  private _exports = new WorkersScriptExportsMap(this, "exports");
  public get exports() {
    return this._exports;
  }
  public putExports(value: { [key: string]: WorkersScriptExports } | cdktn.IResolvable) {
    this._exports.internalValue = value;
  }
  public resetExports() {
    this._exports.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get exportsInput() {
    return this._exports.internalValue;
  }

  // files - computed: false, optional: true, required: false
  private _files = new WorkersScriptFilesMap(this, "files");
  public get files() {
    return this._files;
  }
  public putFiles(value: { [key: string]: WorkersScriptFiles } | cdktn.IResolvable) {
    this._files.internalValue = value;
  }
  public resetFiles() {
    this._files.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get filesInput() {
    return this._files.internalValue;
  }

  // force - computed: false, optional: true, required: false
  private _force?: boolean | cdktn.IResolvable; 
  public get force() {
    return this.getBooleanAttribute('force');
  }
  public set force(value: boolean | cdktn.IResolvable) {
    this._force = value;
  }
  public resetForce() {
    this._force = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get forceInput() {
    return this._force;
  }

  // handlers - computed: true, optional: false, required: false
  public get handlers() {
    return this.getListAttribute('handlers');
  }

  // has_assets - computed: true, optional: false, required: false
  public get hasAssets() {
    return this.getBooleanAttribute('has_assets');
  }

  // has_modules - computed: true, optional: false, required: false
  public get hasModules() {
    return this.getBooleanAttribute('has_modules');
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // keep_assets - computed: false, optional: true, required: false
  private _keepAssets?: boolean | cdktn.IResolvable; 
  public get keepAssets() {
    return this.getBooleanAttribute('keep_assets');
  }
  public set keepAssets(value: boolean | cdktn.IResolvable) {
    this._keepAssets = value;
  }
  public resetKeepAssets() {
    this._keepAssets = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get keepAssetsInput() {
    return this._keepAssets;
  }

  // keep_bindings - computed: false, optional: true, required: false
  private _keepBindings?: string[]; 
  public get keepBindings() {
    return cdktn.Fn.tolist(this.getListAttribute('keep_bindings'));
  }
  public set keepBindings(value: string[]) {
    this._keepBindings = value;
  }
  public resetKeepBindings() {
    this._keepBindings = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get keepBindingsInput() {
    return this._keepBindings;
  }

  // last_deployed_from - computed: true, optional: false, required: false
  public get lastDeployedFrom() {
    return this.getStringAttribute('last_deployed_from');
  }

  // limits - computed: false, optional: true, required: false
  private _limits = new WorkersScriptLimitsOutputReference(this, "limits");
  public get limits() {
    return this._limits;
  }
  public putLimits(value: WorkersScriptLimits) {
    this._limits.internalValue = value;
  }
  public resetLimits() {
    this._limits.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get limitsInput() {
    return this._limits.internalValue;
  }

  // logpush - computed: true, optional: true, required: false
  private _logpush?: boolean | cdktn.IResolvable; 
  public get logpush() {
    return this.getBooleanAttribute('logpush');
  }
  public set logpush(value: boolean | cdktn.IResolvable) {
    this._logpush = value;
  }
  public resetLogpush() {
    this._logpush = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get logpushInput() {
    return this._logpush;
  }

  // main_module - computed: false, optional: true, required: false
  private _mainModule?: string; 
  public get mainModule() {
    return this.getStringAttribute('main_module');
  }
  public set mainModule(value: string) {
    this._mainModule = value;
  }
  public resetMainModule() {
    this._mainModule = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get mainModuleInput() {
    return this._mainModule;
  }

  // migration_tag - computed: true, optional: false, required: false
  public get migrationTag() {
    return this.getStringAttribute('migration_tag');
  }

  // migrations - computed: false, optional: true, required: false
  private _migrations = new WorkersScriptMigrationsOutputReference(this, "migrations");
  public get migrations() {
    return this._migrations;
  }
  public putMigrations(value: WorkersScriptMigrations) {
    this._migrations.internalValue = value;
  }
  public resetMigrations() {
    this._migrations.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get migrationsInput() {
    return this._migrations.internalValue;
  }

  // modified_on - computed: true, optional: false, required: false
  public get modifiedOn() {
    return this.getStringAttribute('modified_on');
  }

  // named_handlers - computed: true, optional: false, required: false
  private _namedHandlers = new WorkersScriptNamedHandlersList(this, "named_handlers", false);
  public get namedHandlers() {
    return this._namedHandlers;
  }

  // observability - computed: false, optional: true, required: false
  private _observability = new WorkersScriptObservabilityOutputReference(this, "observability");
  public get observability() {
    return this._observability;
  }
  public putObservability(value: WorkersScriptObservability) {
    this._observability.internalValue = value;
  }
  public resetObservability() {
    this._observability.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get observabilityInput() {
    return this._observability.internalValue;
  }

  // package_dependencies - computed: false, optional: true, required: false
  private _packageDependencies = new WorkersScriptPackageDependenciesList(this, "package_dependencies", false);
  public get packageDependencies() {
    return this._packageDependencies;
  }
  public putPackageDependencies(value: WorkersScriptPackageDependencies[] | cdktn.IResolvable) {
    this._packageDependencies.internalValue = value;
  }
  public resetPackageDependencies() {
    this._packageDependencies.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get packageDependenciesInput() {
    return this._packageDependencies.internalValue;
  }

  // placement - computed: true, optional: true, required: false
  private _placement = new WorkersScriptPlacementOutputReference(this, "placement");
  public get placement() {
    return this._placement;
  }
  public putPlacement(value: WorkersScriptPlacement) {
    this._placement.internalValue = value;
  }
  public resetPlacement() {
    this._placement.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get placementInput() {
    return this._placement.internalValue;
  }

  // placement_mode - computed: true, optional: false, required: false
  public get placementMode() {
    return this.getStringAttribute('placement_mode');
  }

  // placement_status - computed: true, optional: false, required: false
  public get placementStatus() {
    return this.getStringAttribute('placement_status');
  }

  // script_name - computed: false, optional: false, required: true
  private _scriptName?: string; 
  public get scriptName() {
    return this.getStringAttribute('script_name');
  }
  public set scriptName(value: string) {
    this._scriptName = value;
  }
  // Temporarily expose input value. Use with caution.
  public get scriptNameInput() {
    return this._scriptName;
  }

  // startup_time_ms - computed: true, optional: false, required: false
  public get startupTimeMs() {
    return this.getNumberAttribute('startup_time_ms');
  }

  // tail_consumers - computed: true, optional: true, required: false
  private _tailConsumers = new WorkersScriptTailConsumersList(this, "tail_consumers", true);
  public get tailConsumers() {
    return this._tailConsumers;
  }
  public putTailConsumers(value: WorkersScriptTailConsumers[] | cdktn.IResolvable) {
    this._tailConsumers.internalValue = value;
  }
  public resetTailConsumers() {
    this._tailConsumers.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tailConsumersInput() {
    return this._tailConsumers.internalValue;
  }

  // usage_model - computed: true, optional: true, required: false
  private _usageModel?: string; 
  public get usageModel() {
    return this.getStringAttribute('usage_model');
  }
  public set usageModel(value: string) {
    this._usageModel = value;
  }
  public resetUsageModel() {
    this._usageModel = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get usageModelInput() {
    return this._usageModel;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      account_id: cdktn.stringToTerraform(this._accountId),
      annotations: workersScriptAnnotationsToTerraform(this._annotations.internalValue),
      assets: workersScriptAssetsToTerraform(this._assets.internalValue),
      bindings: cdktn.listMapper(workersScriptBindingsToTerraform, false)(this._bindings.internalValue),
      bindings_inherit: cdktn.stringToTerraform(this._bindingsInherit),
      body_part: cdktn.stringToTerraform(this._bodyPart),
      cache_options: workersScriptCacheOptionsToTerraform(this._cacheOptions.internalValue),
      code_update_strategy: workersScriptCodeUpdateStrategyToTerraform(this._codeUpdateStrategy.internalValue),
      compatibility_date: cdktn.stringToTerraform(this._compatibilityDate),
      compatibility_flags: cdktn.listMapper(cdktn.stringToTerraform, false)(this._compatibilityFlags),
      content: cdktn.stringToTerraform(this._content),
      content_file: cdktn.stringToTerraform(this._contentFile),
      content_sha256: cdktn.stringToTerraform(this._contentSha256),
      content_type: cdktn.stringToTerraform(this._contentType),
      exports: cdktn.hashMapper(workersScriptExportsToTerraform)(this._exports.internalValue),
      files: cdktn.hashMapper(workersScriptFilesToTerraform)(this._files.internalValue),
      force: cdktn.booleanToTerraform(this._force),
      keep_assets: cdktn.booleanToTerraform(this._keepAssets),
      keep_bindings: cdktn.listMapper(cdktn.stringToTerraform, false)(this._keepBindings),
      limits: workersScriptLimitsToTerraform(this._limits.internalValue),
      logpush: cdktn.booleanToTerraform(this._logpush),
      main_module: cdktn.stringToTerraform(this._mainModule),
      migrations: workersScriptMigrationsToTerraform(this._migrations.internalValue),
      observability: workersScriptObservabilityToTerraform(this._observability.internalValue),
      package_dependencies: cdktn.listMapper(workersScriptPackageDependenciesToTerraform, false)(this._packageDependencies.internalValue),
      placement: workersScriptPlacementToTerraform(this._placement.internalValue),
      script_name: cdktn.stringToTerraform(this._scriptName),
      tail_consumers: cdktn.listMapper(workersScriptTailConsumersToTerraform, false)(this._tailConsumers.internalValue),
      usage_model: cdktn.stringToTerraform(this._usageModel),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      account_id: {
        value: cdktn.stringToHclTerraform(this._accountId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      annotations: {
        value: workersScriptAnnotationsToHclTerraform(this._annotations.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "WorkersScriptAnnotations",
      },
      assets: {
        value: workersScriptAssetsToHclTerraform(this._assets.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "WorkersScriptAssets",
      },
      bindings: {
        value: cdktn.listMapperHcl(workersScriptBindingsToHclTerraform, false)(this._bindings.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "WorkersScriptBindingsList",
      },
      bindings_inherit: {
        value: cdktn.stringToHclTerraform(this._bindingsInherit),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      body_part: {
        value: cdktn.stringToHclTerraform(this._bodyPart),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      cache_options: {
        value: workersScriptCacheOptionsToHclTerraform(this._cacheOptions.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "WorkersScriptCacheOptions",
      },
      code_update_strategy: {
        value: workersScriptCodeUpdateStrategyToHclTerraform(this._codeUpdateStrategy.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "WorkersScriptCodeUpdateStrategy",
      },
      compatibility_date: {
        value: cdktn.stringToHclTerraform(this._compatibilityDate),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      compatibility_flags: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._compatibilityFlags),
        isBlock: false,
        type: "set",
        storageClassType: "stringList",
      },
      content: {
        value: cdktn.stringToHclTerraform(this._content),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      content_file: {
        value: cdktn.stringToHclTerraform(this._contentFile),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      content_sha256: {
        value: cdktn.stringToHclTerraform(this._contentSha256),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      content_type: {
        value: cdktn.stringToHclTerraform(this._contentType),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      exports: {
        value: cdktn.hashMapperHcl(workersScriptExportsToHclTerraform)(this._exports.internalValue),
        isBlock: true,
        type: "map",
        storageClassType: "WorkersScriptExportsMap",
      },
      files: {
        value: cdktn.hashMapperHcl(workersScriptFilesToHclTerraform)(this._files.internalValue),
        isBlock: true,
        type: "map",
        storageClassType: "WorkersScriptFilesMap",
      },
      force: {
        value: cdktn.booleanToHclTerraform(this._force),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      keep_assets: {
        value: cdktn.booleanToHclTerraform(this._keepAssets),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      keep_bindings: {
        value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(this._keepBindings),
        isBlock: false,
        type: "set",
        storageClassType: "stringList",
      },
      limits: {
        value: workersScriptLimitsToHclTerraform(this._limits.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "WorkersScriptLimits",
      },
      logpush: {
        value: cdktn.booleanToHclTerraform(this._logpush),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      main_module: {
        value: cdktn.stringToHclTerraform(this._mainModule),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      migrations: {
        value: workersScriptMigrationsToHclTerraform(this._migrations.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "WorkersScriptMigrations",
      },
      observability: {
        value: workersScriptObservabilityToHclTerraform(this._observability.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "WorkersScriptObservability",
      },
      package_dependencies: {
        value: cdktn.listMapperHcl(workersScriptPackageDependenciesToHclTerraform, false)(this._packageDependencies.internalValue),
        isBlock: true,
        type: "list",
        storageClassType: "WorkersScriptPackageDependenciesList",
      },
      placement: {
        value: workersScriptPlacementToHclTerraform(this._placement.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "WorkersScriptPlacement",
      },
      script_name: {
        value: cdktn.stringToHclTerraform(this._scriptName),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      tail_consumers: {
        value: cdktn.listMapperHcl(workersScriptTailConsumersToHclTerraform, false)(this._tailConsumers.internalValue),
        isBlock: true,
        type: "set",
        storageClassType: "WorkersScriptTailConsumersList",
      },
      usage_model: {
        value: cdktn.stringToHclTerraform(this._usageModel),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
