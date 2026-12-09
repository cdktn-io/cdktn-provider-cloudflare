/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface NotificationPolicyConfig extends cdktn.TerraformMetaArguments {
  /**
  * The account id
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#account_id NotificationPolicy#account_id}
  */
  readonly accountId: string;
  /**
  * Optional specification of how often to re-alert from the same incident, not support on all alert types.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#alert_interval NotificationPolicy#alert_interval}
  */
  readonly alertInterval?: string;
  /**
  * Refers to which event will trigger a Notification dispatch. You can use the endpoint to get available alert types which then will give you a list of possible values. This enum lists every alert type, not the ones a given account can create, since some types depend on entitlements or account type. To get the alert types an account can create, call `GET /accounts/{account_id}/alerting/v3/available_alerts`.
  * Available values: "abuse_report_alert", "access_custom_certificate_expiration_type", "advanced_ddos_attack_l4_alert", "advanced_ddos_attack_l7_alert", "advanced_http_alert_error", "attack_lifecycle", "bgp_advertisement_change", "bgp_hijack_notification", "billing_budget_alert", "billing_usage_alert", "block_notification_block_removed", "block_notification_new_block", "block_notification_review_rejected", "bot_traffic_basic_alert", "brand_protection_alert", "brand_protection_digest", "casb_weekly_digest", "clickhouse_alert_fw_anomaly", "clickhouse_alert_fw_ent_anomaly", "closed_port_scan_alert", "cloudforce_one_request_notification", "cmd_managed_defense_notification", "cni_maintenance_notification", "containers_security_alert", "custom_analytics", "custom_bot_detection_alert", "custom_ssl_certificate_event_type", "dedicated_ssl_certificate_event_type", "device_connectivity_anomaly_alert", "dex_device_connectivity_alert", "dex_synthetic_test_availability_alert", "dex_synthetic_test_latency_alert", "dos_attack_l4", "dos_attack_l7", "executive_communications", "expiring_service_token_alert", "failing_logpush_job_disabled_alert", "fbm_auto_advertisement", "fbm_dosd_attack", "fbm_volumetric_attack", "health_check_status_notification", "hostname_aop_custom_certificate_expiration_type", "http_alert_edge_error", "http_alert_origin_error", "image_notification", "image_resizing_notification", "incident_alert", "leaked_service_token_alert", "load_balancing_health_alert", "load_balancing_pool_enablement_alert", "log_explorer_ingest_rate_limit", "log_explorer_scheduled_query_results_alert", "logo_match_alert", "magic_endpoint_healthcheck_alert", "magic_tunnel_health_check_event", "magic_wan_tunnel_health", "maintenance_event_notification", "mtls_certificate_store_certificate_expiration_type", "open_port_scan_alert", "pages_event_alert", "radar_notification", "real_origin_monitoring", "scriptmonitor_alert_new_code_change_detections", "scriptmonitor_alert_new_hosts", "scriptmonitor_alert_new_malicious_hosts", "scriptmonitor_alert_new_malicious_scripts", "scriptmonitor_alert_new_malicious_url", "scriptmonitor_alert_new_max_length_resource_url", "scriptmonitor_alert_new_resources", "secondary_dns_all_primaries_failing", "secondary_dns_primaries_failing", "secondary_dns_warning", "secondary_dns_zone_successfully_updated", "secondary_dns_zone_validation_warning", "security_insights_alert", "sentinel_alert", "stakeout_credential_leak_alert", "stakeout_saved_query_daily_digest_alert", "stakeout_saved_query_immediate_alert", "stream_live_notifications", "synthetic_test_latency_alert", "synthetic_test_low_availability_alert", "traffic_anomalies_alert", "tunnel_health_event", "tunnel_update_event", "universal_ssl_event_type", "web_analytics_metrics_update", "workers_for_platforms_security_alert", "workers_observability_alert", "workers_observability_real_time_issue", "zone_aop_custom_certificate_expiration_type".
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#alert_type NotificationPolicy#alert_type}
  */
  readonly alertType: string;
  /**
  * Optional description for the Notification policy.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#description NotificationPolicy#description}
  */
  readonly description?: string;
  /**
  * Whether or not the Notification policy is enabled.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#enabled NotificationPolicy#enabled}
  */
  readonly enabled?: boolean | cdktn.IResolvable;
  /**
  * Optional filters that allow you to be alerted only on a subset of events for that alert type based on some criteria. This is only available for select alert types. See alert type documentation for more details.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#filters NotificationPolicy#filters}
  */
  readonly filters?: NotificationPolicyFilters;
  /**
  * List of IDs that will be used when dispatching a notification. IDs for email type will be the email address.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#mechanisms NotificationPolicy#mechanisms}
  */
  readonly mechanisms: NotificationPolicyMechanisms;
  /**
  * Name of the policy.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#name NotificationPolicy#name}
  */
  readonly name: string;
}
export interface NotificationPolicyFilters {
  /**
  * Usage depends on specific alert type
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#actions NotificationPolicy#actions}
  */
  readonly actions?: string[];
  /**
  * Used for configuring radar_notification
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#affected_asns NotificationPolicy#affected_asns}
  */
  readonly affectedAsns?: string[];
  /**
  * Used for configuring incident_alert
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#affected_components NotificationPolicy#affected_components}
  */
  readonly affectedComponents?: string[];
  /**
  * Used for configuring radar_notification
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#affected_locations NotificationPolicy#affected_locations}
  */
  readonly affectedLocations?: string[];
  /**
  * Used for configuring maintenance_event_notification
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#airport_code NotificationPolicy#airport_code}
  */
  readonly airportCode?: string[];
  /**
  * Usage depends on specific alert type
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#alert_trigger_preferences NotificationPolicy#alert_trigger_preferences}
  */
  readonly alertTriggerPreferences?: string[];
  /**
  * Usage depends on specific alert type. Takes at most one value, a duration such as `4h`. custom_analytics requires it when alert_trigger_preferences is slo, zscore_spike, zscore_drop or zscore_spike_and_drop. There it must be at most 24h, and for the z-score types at least six times alert_trigger_preferences_short_window.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#alert_trigger_preferences_long_window NotificationPolicy#alert_trigger_preferences_long_window}
  */
  readonly alertTriggerPreferencesLongWindow?: string[];
  /**
  * Usage depends on specific alert type. Takes at most one value, a number as a string.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#alert_trigger_preferences_minimum_threshold NotificationPolicy#alert_trigger_preferences_minimum_threshold}
  */
  readonly alertTriggerPreferencesMinimumThreshold?: string[];
  /**
  * Used for configuring custom_analytics, which requires it. Takes exactly one value, the operator that compares the result with alert_trigger_preferences_value. It must be `<` unless alert_trigger_preferences is threshold.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#alert_trigger_preferences_operator NotificationPolicy#alert_trigger_preferences_operator}
  */
  readonly alertTriggerPreferencesOperator?: string[];
  /**
  * Usage depends on specific alert type. Takes at most one value, a duration such as `5m`. custom_analytics requires it, and it must be at least 1m there. queues_lag_alert requires it, at least 5m.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#alert_trigger_preferences_short_window NotificationPolicy#alert_trigger_preferences_short_window}
  */
  readonly alertTriggerPreferencesShortWindow?: string[];
  /**
  * Usage depends on specific alert type
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#alert_trigger_preferences_value NotificationPolicy#alert_trigger_preferences_value}
  */
  readonly alertTriggerPreferencesValue?: string[];
  /**
  * Used for configuring magic_endpoint_healthcheck_alert. Takes one or more health check IDs, each a UUID. That alert type requires check_id together with alert_trigger_preferences set to slo, a numeric alert_trigger_preferences_value, and selectors set to failures.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#check_id NotificationPolicy#check_id}
  */
  readonly checkId?: string[];
  /**
  * Used for configuring load_balancing_pool_enablement_alert
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#enabled NotificationPolicy#enabled}
  */
  readonly enabled?: string[];
  /**
  * Used for configuring pages_event_alert
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#environment NotificationPolicy#environment}
  */
  readonly environment?: string[];
  /**
  * Used for configuring pages_event_alert
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#event NotificationPolicy#event}
  */
  readonly event?: string[];
  /**
  * Used for configuring load_balancing_health_alert
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#event_source NotificationPolicy#event_source}
  */
  readonly eventSource?: string[];
  /**
  * Usage depends on specific alert type
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#event_type NotificationPolicy#event_type}
  */
  readonly eventType?: string[];
  /**
  * Used for configuring custom_analytics when source is sql_api. Other sources reject it. Takes at most one value, how often the query runs, as a duration in whole seconds such as `5m`. It can't be shorter than the minimum for the query, which is 1m, or 10m for Log Explorer datasets. If it's omitted, the API sets it to that minimum. Removing it from the configuration while nothing else changes keeps the stored value.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#execution_interval NotificationPolicy#execution_interval}
  */
  readonly executionInterval?: string[];
  /**
  * Usage depends on specific alert type
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#group_by NotificationPolicy#group_by}
  */
  readonly groupBy?: string[];
  /**
  * Used for configuring health_check_status_notification
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#health_check_id NotificationPolicy#health_check_id}
  */
  readonly healthCheckId?: string[];
  /**
  * Used for configuring incident_alert
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#incident_impact NotificationPolicy#incident_impact}
  */
  readonly incidentImpact?: string[];
  /**
  * Used for configuring stream_live_notifications
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#input_id NotificationPolicy#input_id}
  */
  readonly inputId?: string[];
  /**
  * Used for configuring security_insights_alert
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#insight_class NotificationPolicy#insight_class}
  */
  readonly insightClass?: string[];
  /**
  * Used for configuring billing_usage_alert
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#limit NotificationPolicy#limit}
  */
  readonly limit?: string[];
  /**
  * Used for configuring logo_match_alert
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#logo_tag NotificationPolicy#logo_tag}
  */
  readonly logoTag?: string[];
  /**
  * Used for configuring advanced_ddos_attack_l4_alert
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#megabits_per_second NotificationPolicy#megabits_per_second}
  */
  readonly megabitsPerSecond?: string[];
  /**
  * Used for configuring load_balancing_health_alert
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#new_health NotificationPolicy#new_health}
  */
  readonly newHealth?: string[];
  /**
  * Used for configuring tunnel_health_event
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#new_status NotificationPolicy#new_status}
  */
  readonly newStatus?: string[];
  /**
  * Used for configuring advanced_ddos_attack_l4_alert
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#packets_per_second NotificationPolicy#packets_per_second}
  */
  readonly packetsPerSecond?: string[];
  /**
  * Usage depends on specific alert type
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#pool_id NotificationPolicy#pool_id}
  */
  readonly poolId?: string[];
  /**
  * Usage depends on specific alert type
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#pop_names NotificationPolicy#pop_names}
  */
  readonly popNames?: string[];
  /**
  * Used for configuring billing_usage_alert
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#product NotificationPolicy#product}
  */
  readonly product?: string[];
  /**
  * Used for configuring pages_event_alert
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#project_id NotificationPolicy#project_id}
  */
  readonly projectId?: string[];
  /**
  * Used for configuring advanced_ddos_attack_l4_alert
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#protocol NotificationPolicy#protocol}
  */
  readonly protocol?: string[];
  /**
  * Used for configuring stakeout_saved_query_daily_digest_alert and stakeout_saved_query_immediate_alert, which require it. Takes exactly one value, the saved query ID.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#query_id NotificationPolicy#query_id}
  */
  readonly queryId?: string[];
  /**
  * Usage depends on specific alert type
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#query_tag NotificationPolicy#query_tag}
  */
  readonly queryTag?: string[];
  /**
  * Used for configuring advanced_ddos_attack_l7_alert
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#requests_per_second NotificationPolicy#requests_per_second}
  */
  readonly requestsPerSecond?: string[];
  /**
  * Usage depends on specific alert type
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#selectors NotificationPolicy#selectors}
  */
  readonly selectors?: string[];
  /**
  * Used for configuring clickhouse_alert_fw_ent_anomaly
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#services NotificationPolicy#services}
  */
  readonly services?: string[];
  /**
  * Usage depends on specific alert type
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#slo NotificationPolicy#slo}
  */
  readonly slo?: string[];
  /**
  * Used for configuring custom_analytics, which requires it. Takes exactly one value, the dataset the alert queries.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#source NotificationPolicy#source}
  */
  readonly source?: string[];
  /**
  * Used for configuring health_check_status_notification
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#status NotificationPolicy#status}
  */
  readonly status?: string[];
  /**
  * Used for configuring advanced_ddos_attack_l7_alert
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#target_hostname NotificationPolicy#target_hostname}
  */
  readonly targetHostname?: string[];
  /**
  * Used for configuring advanced_ddos_attack_l4_alert
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#target_ip NotificationPolicy#target_ip}
  */
  readonly targetIp?: string[];
  /**
  * Used for configuring advanced_ddos_attack_l7_alert
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#target_zone_name NotificationPolicy#target_zone_name}
  */
  readonly targetZoneName?: string[];
  /**
  * Access service token IDs to include for expiring_service_token_alert. Omit this property to include all current and future service tokens.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#token_id NotificationPolicy#token_id}
  */
  readonly tokenId?: string[];
  /**
  * Used for configuring billing_budget_alert. Takes exactly one value, the budget threshold in US dollars, as a string greater than zero.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#total_spend_dollars NotificationPolicy#total_spend_dollars}
  */
  readonly totalSpendDollars?: string[];
  /**
  * Used for configuring traffic_anomalies_alert
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#traffic_exclusions NotificationPolicy#traffic_exclusions}
  */
  readonly trafficExclusions?: string[];
  /**
  * Used for configuring tunnel_health_event
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#tunnel_id NotificationPolicy#tunnel_id}
  */
  readonly tunnelId?: string[];
  /**
  * Usage depends on specific alert type
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#tunnel_name NotificationPolicy#tunnel_name}
  */
  readonly tunnelName?: string[];
  /**
  * Usage depends on specific alert type
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#type NotificationPolicy#type}
  */
  readonly type?: string[];
  /**
  * Usage depends on specific alert type
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#where NotificationPolicy#where}
  */
  readonly where?: string[];
  /**
  * Usage depends on specific alert type
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#zones NotificationPolicy#zones}
  */
  readonly zones?: string[];
}

export function notificationPolicyFiltersToTerraform(struct?: NotificationPolicyFilters | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    actions: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.actions),
    affected_asns: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.affectedAsns),
    affected_components: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.affectedComponents),
    affected_locations: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.affectedLocations),
    airport_code: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.airportCode),
    alert_trigger_preferences: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.alertTriggerPreferences),
    alert_trigger_preferences_long_window: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.alertTriggerPreferencesLongWindow),
    alert_trigger_preferences_minimum_threshold: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.alertTriggerPreferencesMinimumThreshold),
    alert_trigger_preferences_operator: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.alertTriggerPreferencesOperator),
    alert_trigger_preferences_short_window: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.alertTriggerPreferencesShortWindow),
    alert_trigger_preferences_value: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.alertTriggerPreferencesValue),
    check_id: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.checkId),
    enabled: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.enabled),
    environment: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.environment),
    event: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.event),
    event_source: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.eventSource),
    event_type: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.eventType),
    execution_interval: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.executionInterval),
    group_by: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.groupBy),
    health_check_id: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.healthCheckId),
    incident_impact: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.incidentImpact),
    input_id: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.inputId),
    insight_class: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.insightClass),
    limit: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.limit),
    logo_tag: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.logoTag),
    megabits_per_second: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.megabitsPerSecond),
    new_health: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.newHealth),
    new_status: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.newStatus),
    packets_per_second: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.packetsPerSecond),
    pool_id: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.poolId),
    pop_names: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.popNames),
    product: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.product),
    project_id: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.projectId),
    protocol: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.protocol),
    query_id: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.queryId),
    query_tag: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.queryTag),
    requests_per_second: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.requestsPerSecond),
    selectors: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.selectors),
    services: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.services),
    slo: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.slo),
    source: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.source),
    status: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.status),
    target_hostname: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.targetHostname),
    target_ip: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.targetIp),
    target_zone_name: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.targetZoneName),
    token_id: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.tokenId),
    total_spend_dollars: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.totalSpendDollars),
    traffic_exclusions: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.trafficExclusions),
    tunnel_id: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.tunnelId),
    tunnel_name: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.tunnelName),
    type: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.type),
    where: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.where),
    zones: cdktn.listMapper(cdktn.stringToTerraform, false)(struct!.zones),
  }
}


export function notificationPolicyFiltersToHclTerraform(struct?: NotificationPolicyFilters | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    actions: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.actions),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    affected_asns: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.affectedAsns),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    affected_components: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.affectedComponents),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    affected_locations: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.affectedLocations),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    airport_code: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.airportCode),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    alert_trigger_preferences: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.alertTriggerPreferences),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    alert_trigger_preferences_long_window: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.alertTriggerPreferencesLongWindow),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    alert_trigger_preferences_minimum_threshold: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.alertTriggerPreferencesMinimumThreshold),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    alert_trigger_preferences_operator: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.alertTriggerPreferencesOperator),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    alert_trigger_preferences_short_window: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.alertTriggerPreferencesShortWindow),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    alert_trigger_preferences_value: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.alertTriggerPreferencesValue),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    check_id: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.checkId),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    enabled: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.enabled),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    environment: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.environment),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    event: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.event),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    event_source: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.eventSource),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    event_type: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.eventType),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    execution_interval: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.executionInterval),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    group_by: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.groupBy),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    health_check_id: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.healthCheckId),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    incident_impact: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.incidentImpact),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    input_id: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.inputId),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    insight_class: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.insightClass),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    limit: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.limit),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    logo_tag: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.logoTag),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    megabits_per_second: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.megabitsPerSecond),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    new_health: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.newHealth),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    new_status: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.newStatus),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    packets_per_second: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.packetsPerSecond),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    pool_id: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.poolId),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    pop_names: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.popNames),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    product: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.product),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    project_id: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.projectId),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    protocol: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.protocol),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    query_id: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.queryId),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    query_tag: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.queryTag),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    requests_per_second: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.requestsPerSecond),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    selectors: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.selectors),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    services: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.services),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    slo: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.slo),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    source: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.source),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    status: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.status),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    target_hostname: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.targetHostname),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    target_ip: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.targetIp),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    target_zone_name: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.targetZoneName),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    token_id: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.tokenId),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    total_spend_dollars: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.totalSpendDollars),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    traffic_exclusions: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.trafficExclusions),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    tunnel_id: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.tunnelId),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    tunnel_name: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.tunnelName),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    type: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.type),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    where: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.where),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
    zones: {
      value: cdktn.listMapperHcl(cdktn.stringToHclTerraform, false)(struct!.zones),
      isBlock: false,
      type: "list",
      storageClassType: "stringList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NotificationPolicyFiltersOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): NotificationPolicyFilters | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._actions !== undefined) {
      hasAnyValues = true;
      internalValueResult.actions = this._actions;
    }
    if (this._affectedAsns !== undefined) {
      hasAnyValues = true;
      internalValueResult.affectedAsns = this._affectedAsns;
    }
    if (this._affectedComponents !== undefined) {
      hasAnyValues = true;
      internalValueResult.affectedComponents = this._affectedComponents;
    }
    if (this._affectedLocations !== undefined) {
      hasAnyValues = true;
      internalValueResult.affectedLocations = this._affectedLocations;
    }
    if (this._airportCode !== undefined) {
      hasAnyValues = true;
      internalValueResult.airportCode = this._airportCode;
    }
    if (this._alertTriggerPreferences !== undefined) {
      hasAnyValues = true;
      internalValueResult.alertTriggerPreferences = this._alertTriggerPreferences;
    }
    if (this._alertTriggerPreferencesLongWindow !== undefined) {
      hasAnyValues = true;
      internalValueResult.alertTriggerPreferencesLongWindow = this._alertTriggerPreferencesLongWindow;
    }
    if (this._alertTriggerPreferencesMinimumThreshold !== undefined) {
      hasAnyValues = true;
      internalValueResult.alertTriggerPreferencesMinimumThreshold = this._alertTriggerPreferencesMinimumThreshold;
    }
    if (this._alertTriggerPreferencesOperator !== undefined) {
      hasAnyValues = true;
      internalValueResult.alertTriggerPreferencesOperator = this._alertTriggerPreferencesOperator;
    }
    if (this._alertTriggerPreferencesShortWindow !== undefined) {
      hasAnyValues = true;
      internalValueResult.alertTriggerPreferencesShortWindow = this._alertTriggerPreferencesShortWindow;
    }
    if (this._alertTriggerPreferencesValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.alertTriggerPreferencesValue = this._alertTriggerPreferencesValue;
    }
    if (this._checkId !== undefined) {
      hasAnyValues = true;
      internalValueResult.checkId = this._checkId;
    }
    if (this._enabled !== undefined) {
      hasAnyValues = true;
      internalValueResult.enabled = this._enabled;
    }
    if (this._environment !== undefined) {
      hasAnyValues = true;
      internalValueResult.environment = this._environment;
    }
    if (this._event !== undefined) {
      hasAnyValues = true;
      internalValueResult.event = this._event;
    }
    if (this._eventSource !== undefined) {
      hasAnyValues = true;
      internalValueResult.eventSource = this._eventSource;
    }
    if (this._eventType !== undefined) {
      hasAnyValues = true;
      internalValueResult.eventType = this._eventType;
    }
    if (this._executionInterval !== undefined) {
      hasAnyValues = true;
      internalValueResult.executionInterval = this._executionInterval;
    }
    if (this._groupBy !== undefined) {
      hasAnyValues = true;
      internalValueResult.groupBy = this._groupBy;
    }
    if (this._healthCheckId !== undefined) {
      hasAnyValues = true;
      internalValueResult.healthCheckId = this._healthCheckId;
    }
    if (this._incidentImpact !== undefined) {
      hasAnyValues = true;
      internalValueResult.incidentImpact = this._incidentImpact;
    }
    if (this._inputId !== undefined) {
      hasAnyValues = true;
      internalValueResult.inputId = this._inputId;
    }
    if (this._insightClass !== undefined) {
      hasAnyValues = true;
      internalValueResult.insightClass = this._insightClass;
    }
    if (this._limit !== undefined) {
      hasAnyValues = true;
      internalValueResult.limit = this._limit;
    }
    if (this._logoTag !== undefined) {
      hasAnyValues = true;
      internalValueResult.logoTag = this._logoTag;
    }
    if (this._megabitsPerSecond !== undefined) {
      hasAnyValues = true;
      internalValueResult.megabitsPerSecond = this._megabitsPerSecond;
    }
    if (this._newHealth !== undefined) {
      hasAnyValues = true;
      internalValueResult.newHealth = this._newHealth;
    }
    if (this._newStatus !== undefined) {
      hasAnyValues = true;
      internalValueResult.newStatus = this._newStatus;
    }
    if (this._packetsPerSecond !== undefined) {
      hasAnyValues = true;
      internalValueResult.packetsPerSecond = this._packetsPerSecond;
    }
    if (this._poolId !== undefined) {
      hasAnyValues = true;
      internalValueResult.poolId = this._poolId;
    }
    if (this._popNames !== undefined) {
      hasAnyValues = true;
      internalValueResult.popNames = this._popNames;
    }
    if (this._product !== undefined) {
      hasAnyValues = true;
      internalValueResult.product = this._product;
    }
    if (this._projectId !== undefined) {
      hasAnyValues = true;
      internalValueResult.projectId = this._projectId;
    }
    if (this._protocol !== undefined) {
      hasAnyValues = true;
      internalValueResult.protocol = this._protocol;
    }
    if (this._queryId !== undefined) {
      hasAnyValues = true;
      internalValueResult.queryId = this._queryId;
    }
    if (this._queryTag !== undefined) {
      hasAnyValues = true;
      internalValueResult.queryTag = this._queryTag;
    }
    if (this._requestsPerSecond !== undefined) {
      hasAnyValues = true;
      internalValueResult.requestsPerSecond = this._requestsPerSecond;
    }
    if (this._selectors !== undefined) {
      hasAnyValues = true;
      internalValueResult.selectors = this._selectors;
    }
    if (this._services !== undefined) {
      hasAnyValues = true;
      internalValueResult.services = this._services;
    }
    if (this._slo !== undefined) {
      hasAnyValues = true;
      internalValueResult.slo = this._slo;
    }
    if (this._source !== undefined) {
      hasAnyValues = true;
      internalValueResult.source = this._source;
    }
    if (this._status !== undefined) {
      hasAnyValues = true;
      internalValueResult.status = this._status;
    }
    if (this._targetHostname !== undefined) {
      hasAnyValues = true;
      internalValueResult.targetHostname = this._targetHostname;
    }
    if (this._targetIp !== undefined) {
      hasAnyValues = true;
      internalValueResult.targetIp = this._targetIp;
    }
    if (this._targetZoneName !== undefined) {
      hasAnyValues = true;
      internalValueResult.targetZoneName = this._targetZoneName;
    }
    if (this._tokenId !== undefined) {
      hasAnyValues = true;
      internalValueResult.tokenId = this._tokenId;
    }
    if (this._totalSpendDollars !== undefined) {
      hasAnyValues = true;
      internalValueResult.totalSpendDollars = this._totalSpendDollars;
    }
    if (this._trafficExclusions !== undefined) {
      hasAnyValues = true;
      internalValueResult.trafficExclusions = this._trafficExclusions;
    }
    if (this._tunnelId !== undefined) {
      hasAnyValues = true;
      internalValueResult.tunnelId = this._tunnelId;
    }
    if (this._tunnelName !== undefined) {
      hasAnyValues = true;
      internalValueResult.tunnelName = this._tunnelName;
    }
    if (this._type !== undefined) {
      hasAnyValues = true;
      internalValueResult.type = this._type;
    }
    if (this._where !== undefined) {
      hasAnyValues = true;
      internalValueResult.where = this._where;
    }
    if (this._zones !== undefined) {
      hasAnyValues = true;
      internalValueResult.zones = this._zones;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NotificationPolicyFilters | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._actions = undefined;
      this._affectedAsns = undefined;
      this._affectedComponents = undefined;
      this._affectedLocations = undefined;
      this._airportCode = undefined;
      this._alertTriggerPreferences = undefined;
      this._alertTriggerPreferencesLongWindow = undefined;
      this._alertTriggerPreferencesMinimumThreshold = undefined;
      this._alertTriggerPreferencesOperator = undefined;
      this._alertTriggerPreferencesShortWindow = undefined;
      this._alertTriggerPreferencesValue = undefined;
      this._checkId = undefined;
      this._enabled = undefined;
      this._environment = undefined;
      this._event = undefined;
      this._eventSource = undefined;
      this._eventType = undefined;
      this._executionInterval = undefined;
      this._groupBy = undefined;
      this._healthCheckId = undefined;
      this._incidentImpact = undefined;
      this._inputId = undefined;
      this._insightClass = undefined;
      this._limit = undefined;
      this._logoTag = undefined;
      this._megabitsPerSecond = undefined;
      this._newHealth = undefined;
      this._newStatus = undefined;
      this._packetsPerSecond = undefined;
      this._poolId = undefined;
      this._popNames = undefined;
      this._product = undefined;
      this._projectId = undefined;
      this._protocol = undefined;
      this._queryId = undefined;
      this._queryTag = undefined;
      this._requestsPerSecond = undefined;
      this._selectors = undefined;
      this._services = undefined;
      this._slo = undefined;
      this._source = undefined;
      this._status = undefined;
      this._targetHostname = undefined;
      this._targetIp = undefined;
      this._targetZoneName = undefined;
      this._tokenId = undefined;
      this._totalSpendDollars = undefined;
      this._trafficExclusions = undefined;
      this._tunnelId = undefined;
      this._tunnelName = undefined;
      this._type = undefined;
      this._where = undefined;
      this._zones = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._actions = value.actions;
      this._affectedAsns = value.affectedAsns;
      this._affectedComponents = value.affectedComponents;
      this._affectedLocations = value.affectedLocations;
      this._airportCode = value.airportCode;
      this._alertTriggerPreferences = value.alertTriggerPreferences;
      this._alertTriggerPreferencesLongWindow = value.alertTriggerPreferencesLongWindow;
      this._alertTriggerPreferencesMinimumThreshold = value.alertTriggerPreferencesMinimumThreshold;
      this._alertTriggerPreferencesOperator = value.alertTriggerPreferencesOperator;
      this._alertTriggerPreferencesShortWindow = value.alertTriggerPreferencesShortWindow;
      this._alertTriggerPreferencesValue = value.alertTriggerPreferencesValue;
      this._checkId = value.checkId;
      this._enabled = value.enabled;
      this._environment = value.environment;
      this._event = value.event;
      this._eventSource = value.eventSource;
      this._eventType = value.eventType;
      this._executionInterval = value.executionInterval;
      this._groupBy = value.groupBy;
      this._healthCheckId = value.healthCheckId;
      this._incidentImpact = value.incidentImpact;
      this._inputId = value.inputId;
      this._insightClass = value.insightClass;
      this._limit = value.limit;
      this._logoTag = value.logoTag;
      this._megabitsPerSecond = value.megabitsPerSecond;
      this._newHealth = value.newHealth;
      this._newStatus = value.newStatus;
      this._packetsPerSecond = value.packetsPerSecond;
      this._poolId = value.poolId;
      this._popNames = value.popNames;
      this._product = value.product;
      this._projectId = value.projectId;
      this._protocol = value.protocol;
      this._queryId = value.queryId;
      this._queryTag = value.queryTag;
      this._requestsPerSecond = value.requestsPerSecond;
      this._selectors = value.selectors;
      this._services = value.services;
      this._slo = value.slo;
      this._source = value.source;
      this._status = value.status;
      this._targetHostname = value.targetHostname;
      this._targetIp = value.targetIp;
      this._targetZoneName = value.targetZoneName;
      this._tokenId = value.tokenId;
      this._totalSpendDollars = value.totalSpendDollars;
      this._trafficExclusions = value.trafficExclusions;
      this._tunnelId = value.tunnelId;
      this._tunnelName = value.tunnelName;
      this._type = value.type;
      this._where = value.where;
      this._zones = value.zones;
    }
  }

  // actions - computed: true, optional: true, required: false
  private _actions?: string[]; 
  public get actions() {
    return this.getListAttribute('actions');
  }
  public set actions(value: string[]) {
    this._actions = value;
  }
  public resetActions() {
    this._actions = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get actionsInput() {
    return this._actions;
  }

  // affected_asns - computed: true, optional: true, required: false
  private _affectedAsns?: string[]; 
  public get affectedAsns() {
    return this.getListAttribute('affected_asns');
  }
  public set affectedAsns(value: string[]) {
    this._affectedAsns = value;
  }
  public resetAffectedAsns() {
    this._affectedAsns = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get affectedAsnsInput() {
    return this._affectedAsns;
  }

  // affected_components - computed: true, optional: true, required: false
  private _affectedComponents?: string[]; 
  public get affectedComponents() {
    return this.getListAttribute('affected_components');
  }
  public set affectedComponents(value: string[]) {
    this._affectedComponents = value;
  }
  public resetAffectedComponents() {
    this._affectedComponents = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get affectedComponentsInput() {
    return this._affectedComponents;
  }

  // affected_locations - computed: true, optional: true, required: false
  private _affectedLocations?: string[]; 
  public get affectedLocations() {
    return this.getListAttribute('affected_locations');
  }
  public set affectedLocations(value: string[]) {
    this._affectedLocations = value;
  }
  public resetAffectedLocations() {
    this._affectedLocations = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get affectedLocationsInput() {
    return this._affectedLocations;
  }

  // airport_code - computed: true, optional: true, required: false
  private _airportCode?: string[]; 
  public get airportCode() {
    return this.getListAttribute('airport_code');
  }
  public set airportCode(value: string[]) {
    this._airportCode = value;
  }
  public resetAirportCode() {
    this._airportCode = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get airportCodeInput() {
    return this._airportCode;
  }

  // alert_trigger_preferences - computed: true, optional: true, required: false
  private _alertTriggerPreferences?: string[]; 
  public get alertTriggerPreferences() {
    return this.getListAttribute('alert_trigger_preferences');
  }
  public set alertTriggerPreferences(value: string[]) {
    this._alertTriggerPreferences = value;
  }
  public resetAlertTriggerPreferences() {
    this._alertTriggerPreferences = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get alertTriggerPreferencesInput() {
    return this._alertTriggerPreferences;
  }

  // alert_trigger_preferences_long_window - computed: true, optional: true, required: false
  private _alertTriggerPreferencesLongWindow?: string[]; 
  public get alertTriggerPreferencesLongWindow() {
    return this.getListAttribute('alert_trigger_preferences_long_window');
  }
  public set alertTriggerPreferencesLongWindow(value: string[]) {
    this._alertTriggerPreferencesLongWindow = value;
  }
  public resetAlertTriggerPreferencesLongWindow() {
    this._alertTriggerPreferencesLongWindow = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get alertTriggerPreferencesLongWindowInput() {
    return this._alertTriggerPreferencesLongWindow;
  }

  // alert_trigger_preferences_minimum_threshold - computed: true, optional: true, required: false
  private _alertTriggerPreferencesMinimumThreshold?: string[]; 
  public get alertTriggerPreferencesMinimumThreshold() {
    return this.getListAttribute('alert_trigger_preferences_minimum_threshold');
  }
  public set alertTriggerPreferencesMinimumThreshold(value: string[]) {
    this._alertTriggerPreferencesMinimumThreshold = value;
  }
  public resetAlertTriggerPreferencesMinimumThreshold() {
    this._alertTriggerPreferencesMinimumThreshold = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get alertTriggerPreferencesMinimumThresholdInput() {
    return this._alertTriggerPreferencesMinimumThreshold;
  }

  // alert_trigger_preferences_operator - computed: true, optional: true, required: false
  private _alertTriggerPreferencesOperator?: string[]; 
  public get alertTriggerPreferencesOperator() {
    return this.getListAttribute('alert_trigger_preferences_operator');
  }
  public set alertTriggerPreferencesOperator(value: string[]) {
    this._alertTriggerPreferencesOperator = value;
  }
  public resetAlertTriggerPreferencesOperator() {
    this._alertTriggerPreferencesOperator = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get alertTriggerPreferencesOperatorInput() {
    return this._alertTriggerPreferencesOperator;
  }

  // alert_trigger_preferences_short_window - computed: true, optional: true, required: false
  private _alertTriggerPreferencesShortWindow?: string[]; 
  public get alertTriggerPreferencesShortWindow() {
    return this.getListAttribute('alert_trigger_preferences_short_window');
  }
  public set alertTriggerPreferencesShortWindow(value: string[]) {
    this._alertTriggerPreferencesShortWindow = value;
  }
  public resetAlertTriggerPreferencesShortWindow() {
    this._alertTriggerPreferencesShortWindow = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get alertTriggerPreferencesShortWindowInput() {
    return this._alertTriggerPreferencesShortWindow;
  }

  // alert_trigger_preferences_value - computed: true, optional: true, required: false
  private _alertTriggerPreferencesValue?: string[]; 
  public get alertTriggerPreferencesValue() {
    return this.getListAttribute('alert_trigger_preferences_value');
  }
  public set alertTriggerPreferencesValue(value: string[]) {
    this._alertTriggerPreferencesValue = value;
  }
  public resetAlertTriggerPreferencesValue() {
    this._alertTriggerPreferencesValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get alertTriggerPreferencesValueInput() {
    return this._alertTriggerPreferencesValue;
  }

  // check_id - computed: true, optional: true, required: false
  private _checkId?: string[]; 
  public get checkId() {
    return this.getListAttribute('check_id');
  }
  public set checkId(value: string[]) {
    this._checkId = value;
  }
  public resetCheckId() {
    this._checkId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get checkIdInput() {
    return this._checkId;
  }

  // enabled - computed: true, optional: true, required: false
  private _enabled?: string[]; 
  public get enabled() {
    return this.getListAttribute('enabled');
  }
  public set enabled(value: string[]) {
    this._enabled = value;
  }
  public resetEnabled() {
    this._enabled = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get enabledInput() {
    return this._enabled;
  }

  // environment - computed: true, optional: true, required: false
  private _environment?: string[]; 
  public get environment() {
    return this.getListAttribute('environment');
  }
  public set environment(value: string[]) {
    this._environment = value;
  }
  public resetEnvironment() {
    this._environment = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get environmentInput() {
    return this._environment;
  }

  // event - computed: true, optional: true, required: false
  private _event?: string[]; 
  public get event() {
    return this.getListAttribute('event');
  }
  public set event(value: string[]) {
    this._event = value;
  }
  public resetEvent() {
    this._event = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get eventInput() {
    return this._event;
  }

  // event_source - computed: true, optional: true, required: false
  private _eventSource?: string[]; 
  public get eventSource() {
    return this.getListAttribute('event_source');
  }
  public set eventSource(value: string[]) {
    this._eventSource = value;
  }
  public resetEventSource() {
    this._eventSource = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get eventSourceInput() {
    return this._eventSource;
  }

  // event_type - computed: true, optional: true, required: false
  private _eventType?: string[]; 
  public get eventType() {
    return this.getListAttribute('event_type');
  }
  public set eventType(value: string[]) {
    this._eventType = value;
  }
  public resetEventType() {
    this._eventType = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get eventTypeInput() {
    return this._eventType;
  }

  // execution_interval - computed: true, optional: true, required: false
  private _executionInterval?: string[]; 
  public get executionInterval() {
    return this.getListAttribute('execution_interval');
  }
  public set executionInterval(value: string[]) {
    this._executionInterval = value;
  }
  public resetExecutionInterval() {
    this._executionInterval = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get executionIntervalInput() {
    return this._executionInterval;
  }

  // group_by - computed: true, optional: true, required: false
  private _groupBy?: string[]; 
  public get groupBy() {
    return this.getListAttribute('group_by');
  }
  public set groupBy(value: string[]) {
    this._groupBy = value;
  }
  public resetGroupBy() {
    this._groupBy = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get groupByInput() {
    return this._groupBy;
  }

  // health_check_id - computed: true, optional: true, required: false
  private _healthCheckId?: string[]; 
  public get healthCheckId() {
    return this.getListAttribute('health_check_id');
  }
  public set healthCheckId(value: string[]) {
    this._healthCheckId = value;
  }
  public resetHealthCheckId() {
    this._healthCheckId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get healthCheckIdInput() {
    return this._healthCheckId;
  }

  // incident_impact - computed: true, optional: true, required: false
  private _incidentImpact?: string[]; 
  public get incidentImpact() {
    return this.getListAttribute('incident_impact');
  }
  public set incidentImpact(value: string[]) {
    this._incidentImpact = value;
  }
  public resetIncidentImpact() {
    this._incidentImpact = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get incidentImpactInput() {
    return this._incidentImpact;
  }

  // input_id - computed: true, optional: true, required: false
  private _inputId?: string[]; 
  public get inputId() {
    return this.getListAttribute('input_id');
  }
  public set inputId(value: string[]) {
    this._inputId = value;
  }
  public resetInputId() {
    this._inputId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get inputIdInput() {
    return this._inputId;
  }

  // insight_class - computed: true, optional: true, required: false
  private _insightClass?: string[]; 
  public get insightClass() {
    return this.getListAttribute('insight_class');
  }
  public set insightClass(value: string[]) {
    this._insightClass = value;
  }
  public resetInsightClass() {
    this._insightClass = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get insightClassInput() {
    return this._insightClass;
  }

  // limit - computed: true, optional: true, required: false
  private _limit?: string[]; 
  public get limit() {
    return this.getListAttribute('limit');
  }
  public set limit(value: string[]) {
    this._limit = value;
  }
  public resetLimit() {
    this._limit = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get limitInput() {
    return this._limit;
  }

  // logo_tag - computed: true, optional: true, required: false
  private _logoTag?: string[]; 
  public get logoTag() {
    return this.getListAttribute('logo_tag');
  }
  public set logoTag(value: string[]) {
    this._logoTag = value;
  }
  public resetLogoTag() {
    this._logoTag = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get logoTagInput() {
    return this._logoTag;
  }

  // megabits_per_second - computed: true, optional: true, required: false
  private _megabitsPerSecond?: string[]; 
  public get megabitsPerSecond() {
    return this.getListAttribute('megabits_per_second');
  }
  public set megabitsPerSecond(value: string[]) {
    this._megabitsPerSecond = value;
  }
  public resetMegabitsPerSecond() {
    this._megabitsPerSecond = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get megabitsPerSecondInput() {
    return this._megabitsPerSecond;
  }

  // new_health - computed: true, optional: true, required: false
  private _newHealth?: string[]; 
  public get newHealth() {
    return this.getListAttribute('new_health');
  }
  public set newHealth(value: string[]) {
    this._newHealth = value;
  }
  public resetNewHealth() {
    this._newHealth = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get newHealthInput() {
    return this._newHealth;
  }

  // new_status - computed: true, optional: true, required: false
  private _newStatus?: string[]; 
  public get newStatus() {
    return this.getListAttribute('new_status');
  }
  public set newStatus(value: string[]) {
    this._newStatus = value;
  }
  public resetNewStatus() {
    this._newStatus = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get newStatusInput() {
    return this._newStatus;
  }

  // packets_per_second - computed: true, optional: true, required: false
  private _packetsPerSecond?: string[]; 
  public get packetsPerSecond() {
    return this.getListAttribute('packets_per_second');
  }
  public set packetsPerSecond(value: string[]) {
    this._packetsPerSecond = value;
  }
  public resetPacketsPerSecond() {
    this._packetsPerSecond = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get packetsPerSecondInput() {
    return this._packetsPerSecond;
  }

  // pool_id - computed: true, optional: true, required: false
  private _poolId?: string[]; 
  public get poolId() {
    return this.getListAttribute('pool_id');
  }
  public set poolId(value: string[]) {
    this._poolId = value;
  }
  public resetPoolId() {
    this._poolId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get poolIdInput() {
    return this._poolId;
  }

  // pop_names - computed: true, optional: true, required: false
  private _popNames?: string[]; 
  public get popNames() {
    return this.getListAttribute('pop_names');
  }
  public set popNames(value: string[]) {
    this._popNames = value;
  }
  public resetPopNames() {
    this._popNames = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get popNamesInput() {
    return this._popNames;
  }

  // product - computed: true, optional: true, required: false
  private _product?: string[]; 
  public get product() {
    return this.getListAttribute('product');
  }
  public set product(value: string[]) {
    this._product = value;
  }
  public resetProduct() {
    this._product = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get productInput() {
    return this._product;
  }

  // project_id - computed: true, optional: true, required: false
  private _projectId?: string[]; 
  public get projectId() {
    return this.getListAttribute('project_id');
  }
  public set projectId(value: string[]) {
    this._projectId = value;
  }
  public resetProjectId() {
    this._projectId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get projectIdInput() {
    return this._projectId;
  }

  // protocol - computed: true, optional: true, required: false
  private _protocol?: string[]; 
  public get protocol() {
    return this.getListAttribute('protocol');
  }
  public set protocol(value: string[]) {
    this._protocol = value;
  }
  public resetProtocol() {
    this._protocol = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get protocolInput() {
    return this._protocol;
  }

  // query_id - computed: true, optional: true, required: false
  private _queryId?: string[]; 
  public get queryId() {
    return this.getListAttribute('query_id');
  }
  public set queryId(value: string[]) {
    this._queryId = value;
  }
  public resetQueryId() {
    this._queryId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get queryIdInput() {
    return this._queryId;
  }

  // query_tag - computed: true, optional: true, required: false
  private _queryTag?: string[]; 
  public get queryTag() {
    return this.getListAttribute('query_tag');
  }
  public set queryTag(value: string[]) {
    this._queryTag = value;
  }
  public resetQueryTag() {
    this._queryTag = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get queryTagInput() {
    return this._queryTag;
  }

  // requests_per_second - computed: true, optional: true, required: false
  private _requestsPerSecond?: string[]; 
  public get requestsPerSecond() {
    return this.getListAttribute('requests_per_second');
  }
  public set requestsPerSecond(value: string[]) {
    this._requestsPerSecond = value;
  }
  public resetRequestsPerSecond() {
    this._requestsPerSecond = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get requestsPerSecondInput() {
    return this._requestsPerSecond;
  }

  // selectors - computed: true, optional: true, required: false
  private _selectors?: string[]; 
  public get selectors() {
    return this.getListAttribute('selectors');
  }
  public set selectors(value: string[]) {
    this._selectors = value;
  }
  public resetSelectors() {
    this._selectors = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get selectorsInput() {
    return this._selectors;
  }

  // services - computed: true, optional: true, required: false
  private _services?: string[]; 
  public get services() {
    return this.getListAttribute('services');
  }
  public set services(value: string[]) {
    this._services = value;
  }
  public resetServices() {
    this._services = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get servicesInput() {
    return this._services;
  }

  // slo - computed: true, optional: true, required: false
  private _slo?: string[]; 
  public get slo() {
    return this.getListAttribute('slo');
  }
  public set slo(value: string[]) {
    this._slo = value;
  }
  public resetSlo() {
    this._slo = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sloInput() {
    return this._slo;
  }

  // source - computed: true, optional: true, required: false
  private _source?: string[]; 
  public get source() {
    return this.getListAttribute('source');
  }
  public set source(value: string[]) {
    this._source = value;
  }
  public resetSource() {
    this._source = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get sourceInput() {
    return this._source;
  }

  // status - computed: true, optional: true, required: false
  private _status?: string[]; 
  public get status() {
    return this.getListAttribute('status');
  }
  public set status(value: string[]) {
    this._status = value;
  }
  public resetStatus() {
    this._status = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get statusInput() {
    return this._status;
  }

  // target_hostname - computed: true, optional: true, required: false
  private _targetHostname?: string[]; 
  public get targetHostname() {
    return this.getListAttribute('target_hostname');
  }
  public set targetHostname(value: string[]) {
    this._targetHostname = value;
  }
  public resetTargetHostname() {
    this._targetHostname = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get targetHostnameInput() {
    return this._targetHostname;
  }

  // target_ip - computed: true, optional: true, required: false
  private _targetIp?: string[]; 
  public get targetIp() {
    return this.getListAttribute('target_ip');
  }
  public set targetIp(value: string[]) {
    this._targetIp = value;
  }
  public resetTargetIp() {
    this._targetIp = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get targetIpInput() {
    return this._targetIp;
  }

  // target_zone_name - computed: true, optional: true, required: false
  private _targetZoneName?: string[]; 
  public get targetZoneName() {
    return this.getListAttribute('target_zone_name');
  }
  public set targetZoneName(value: string[]) {
    this._targetZoneName = value;
  }
  public resetTargetZoneName() {
    this._targetZoneName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get targetZoneNameInput() {
    return this._targetZoneName;
  }

  // token_id - computed: true, optional: true, required: false
  private _tokenId?: string[]; 
  public get tokenId() {
    return this.getListAttribute('token_id');
  }
  public set tokenId(value: string[]) {
    this._tokenId = value;
  }
  public resetTokenId() {
    this._tokenId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tokenIdInput() {
    return this._tokenId;
  }

  // total_spend_dollars - computed: true, optional: true, required: false
  private _totalSpendDollars?: string[]; 
  public get totalSpendDollars() {
    return this.getListAttribute('total_spend_dollars');
  }
  public set totalSpendDollars(value: string[]) {
    this._totalSpendDollars = value;
  }
  public resetTotalSpendDollars() {
    this._totalSpendDollars = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get totalSpendDollarsInput() {
    return this._totalSpendDollars;
  }

  // traffic_exclusions - computed: true, optional: true, required: false
  private _trafficExclusions?: string[]; 
  public get trafficExclusions() {
    return this.getListAttribute('traffic_exclusions');
  }
  public set trafficExclusions(value: string[]) {
    this._trafficExclusions = value;
  }
  public resetTrafficExclusions() {
    this._trafficExclusions = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get trafficExclusionsInput() {
    return this._trafficExclusions;
  }

  // tunnel_id - computed: true, optional: true, required: false
  private _tunnelId?: string[]; 
  public get tunnelId() {
    return this.getListAttribute('tunnel_id');
  }
  public set tunnelId(value: string[]) {
    this._tunnelId = value;
  }
  public resetTunnelId() {
    this._tunnelId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tunnelIdInput() {
    return this._tunnelId;
  }

  // tunnel_name - computed: true, optional: true, required: false
  private _tunnelName?: string[]; 
  public get tunnelName() {
    return this.getListAttribute('tunnel_name');
  }
  public set tunnelName(value: string[]) {
    this._tunnelName = value;
  }
  public resetTunnelName() {
    this._tunnelName = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get tunnelNameInput() {
    return this._tunnelName;
  }

  // type - computed: true, optional: true, required: false
  private _type?: string[]; 
  public get type() {
    return this.getListAttribute('type');
  }
  public set type(value: string[]) {
    this._type = value;
  }
  public resetType() {
    this._type = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get typeInput() {
    return this._type;
  }

  // where - computed: true, optional: true, required: false
  private _where?: string[]; 
  public get where() {
    return this.getListAttribute('where');
  }
  public set where(value: string[]) {
    this._where = value;
  }
  public resetWhere() {
    this._where = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get whereInput() {
    return this._where;
  }

  // zones - computed: true, optional: true, required: false
  private _zones?: string[]; 
  public get zones() {
    return this.getListAttribute('zones');
  }
  public set zones(value: string[]) {
    this._zones = value;
  }
  public resetZones() {
    this._zones = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get zonesInput() {
    return this._zones;
  }
}
export interface NotificationPolicyMechanismsEmail {
  /**
  * The email address
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#id NotificationPolicy#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
}

export function notificationPolicyMechanismsEmailToTerraform(struct?: NotificationPolicyMechanismsEmail | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    id: cdktn.stringToTerraform(struct!.id),
  }
}


export function notificationPolicyMechanismsEmailToHclTerraform(struct?: NotificationPolicyMechanismsEmail | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    id: {
      value: cdktn.stringToHclTerraform(struct!.id),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NotificationPolicyMechanismsEmailOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): NotificationPolicyMechanismsEmail | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._id !== undefined) {
      hasAnyValues = true;
      internalValueResult.id = this._id;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NotificationPolicyMechanismsEmail | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._id = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._id = value.id;
    }
  }

  // id - computed: false, optional: true, required: false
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
}

export class NotificationPolicyMechanismsEmailList extends cdktn.ComplexList {
  public internalValue? : NotificationPolicyMechanismsEmail[] | cdktn.IResolvable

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
  public get(index: number): NotificationPolicyMechanismsEmailOutputReference {
    return new NotificationPolicyMechanismsEmailOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface NotificationPolicyMechanismsPagerduty {
  /**
  * UUID
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#id NotificationPolicy#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
}

export function notificationPolicyMechanismsPagerdutyToTerraform(struct?: NotificationPolicyMechanismsPagerduty | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    id: cdktn.stringToTerraform(struct!.id),
  }
}


export function notificationPolicyMechanismsPagerdutyToHclTerraform(struct?: NotificationPolicyMechanismsPagerduty | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    id: {
      value: cdktn.stringToHclTerraform(struct!.id),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NotificationPolicyMechanismsPagerdutyOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): NotificationPolicyMechanismsPagerduty | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._id !== undefined) {
      hasAnyValues = true;
      internalValueResult.id = this._id;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NotificationPolicyMechanismsPagerduty | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._id = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._id = value.id;
    }
  }

  // id - computed: false, optional: true, required: false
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
}

export class NotificationPolicyMechanismsPagerdutyList extends cdktn.ComplexList {
  public internalValue? : NotificationPolicyMechanismsPagerduty[] | cdktn.IResolvable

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
  public get(index: number): NotificationPolicyMechanismsPagerdutyOutputReference {
    return new NotificationPolicyMechanismsPagerdutyOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface NotificationPolicyMechanismsWebhooks {
  /**
  * UUID
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#id NotificationPolicy#id}
  *
  * Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
  * If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.
  */
  readonly id?: string;
}

export function notificationPolicyMechanismsWebhooksToTerraform(struct?: NotificationPolicyMechanismsWebhooks | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    id: cdktn.stringToTerraform(struct!.id),
  }
}


export function notificationPolicyMechanismsWebhooksToHclTerraform(struct?: NotificationPolicyMechanismsWebhooks | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    id: {
      value: cdktn.stringToHclTerraform(struct!.id),
      isBlock: false,
      type: "simple",
      storageClassType: "string",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NotificationPolicyMechanismsWebhooksOutputReference extends cdktn.ComplexObject {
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

  public get internalValue(): NotificationPolicyMechanismsWebhooks | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._id !== undefined) {
      hasAnyValues = true;
      internalValueResult.id = this._id;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NotificationPolicyMechanismsWebhooks | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._id = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._id = value.id;
    }
  }

  // id - computed: false, optional: true, required: false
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
}

export class NotificationPolicyMechanismsWebhooksList extends cdktn.ComplexList {
  public internalValue? : NotificationPolicyMechanismsWebhooks[] | cdktn.IResolvable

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
  public get(index: number): NotificationPolicyMechanismsWebhooksOutputReference {
    return new NotificationPolicyMechanismsWebhooksOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}
export interface NotificationPolicyMechanisms {
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#email NotificationPolicy#email}
  */
  readonly email?: NotificationPolicyMechanismsEmail[] | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#pagerduty NotificationPolicy#pagerduty}
  */
  readonly pagerduty?: NotificationPolicyMechanismsPagerduty[] | cdktn.IResolvable;
  /**
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#webhooks NotificationPolicy#webhooks}
  */
  readonly webhooks?: NotificationPolicyMechanismsWebhooks[] | cdktn.IResolvable;
}

export function notificationPolicyMechanismsToTerraform(struct?: NotificationPolicyMechanisms | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
    email: cdktn.listMapper(notificationPolicyMechanismsEmailToTerraform, false)(struct!.email),
    pagerduty: cdktn.listMapper(notificationPolicyMechanismsPagerdutyToTerraform, false)(struct!.pagerduty),
    webhooks: cdktn.listMapper(notificationPolicyMechanismsWebhooksToTerraform, false)(struct!.webhooks),
  }
}


export function notificationPolicyMechanismsToHclTerraform(struct?: NotificationPolicyMechanisms | cdktn.IResolvable): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
    email: {
      value: cdktn.listMapperHcl(notificationPolicyMechanismsEmailToHclTerraform, false)(struct!.email),
      isBlock: true,
      type: "set",
      storageClassType: "NotificationPolicyMechanismsEmailList",
    },
    pagerduty: {
      value: cdktn.listMapperHcl(notificationPolicyMechanismsPagerdutyToHclTerraform, false)(struct!.pagerduty),
      isBlock: true,
      type: "set",
      storageClassType: "NotificationPolicyMechanismsPagerdutyList",
    },
    webhooks: {
      value: cdktn.listMapperHcl(notificationPolicyMechanismsWebhooksToHclTerraform, false)(struct!.webhooks),
      isBlock: true,
      type: "set",
      storageClassType: "NotificationPolicyMechanismsWebhooksList",
    },
  };

  // remove undefined attributes
  return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined));
}

export class NotificationPolicyMechanismsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;
  private resolvableValue?: cdktn.IResolvable;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string) {
    super(terraformResource, terraformAttribute, false);
  }

  public get internalValue(): NotificationPolicyMechanisms | cdktn.IResolvable | undefined {
    if (this.resolvableValue) {
      return this.resolvableValue;
    }
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    if (this._email?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.email = this._email?.internalValue;
    }
    if (this._pagerduty?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.pagerduty = this._pagerduty?.internalValue;
    }
    if (this._webhooks?.internalValue !== undefined) {
      hasAnyValues = true;
      internalValueResult.webhooks = this._webhooks?.internalValue;
    }
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: NotificationPolicyMechanisms | cdktn.IResolvable | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
      this.resolvableValue = undefined;
      this._email.internalValue = undefined;
      this._pagerduty.internalValue = undefined;
      this._webhooks.internalValue = undefined;
    }
    else if (cdktn.Tokenization.isResolvable(value)) {
      this.isEmptyObject = false;
      this.resolvableValue = value;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
      this.resolvableValue = undefined;
      this._email.internalValue = value.email;
      this._pagerduty.internalValue = value.pagerduty;
      this._webhooks.internalValue = value.webhooks;
    }
  }

  // email - computed: false, optional: true, required: false
  private _email = new NotificationPolicyMechanismsEmailList(this, "email", true);
  public get email() {
    return this._email;
  }
  public putEmail(value: NotificationPolicyMechanismsEmail[] | cdktn.IResolvable) {
    this._email.internalValue = value;
  }
  public resetEmail() {
    this._email.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get emailInput() {
    return this._email.internalValue;
  }

  // pagerduty - computed: false, optional: true, required: false
  private _pagerduty = new NotificationPolicyMechanismsPagerdutyList(this, "pagerduty", true);
  public get pagerduty() {
    return this._pagerduty;
  }
  public putPagerduty(value: NotificationPolicyMechanismsPagerduty[] | cdktn.IResolvable) {
    this._pagerduty.internalValue = value;
  }
  public resetPagerduty() {
    this._pagerduty.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get pagerdutyInput() {
    return this._pagerduty.internalValue;
  }

  // webhooks - computed: false, optional: true, required: false
  private _webhooks = new NotificationPolicyMechanismsWebhooksList(this, "webhooks", true);
  public get webhooks() {
    return this._webhooks;
  }
  public putWebhooks(value: NotificationPolicyMechanismsWebhooks[] | cdktn.IResolvable) {
    this._webhooks.internalValue = value;
  }
  public resetWebhooks() {
    this._webhooks.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get webhooksInput() {
    return this._webhooks.internalValue;
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy cloudflare_notification_policy}
*/
export class NotificationPolicy extends cdktn.TerraformResource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "cloudflare_notification_policy";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a NotificationPolicy resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the NotificationPolicy to import
  * @param importFromId The id of the existing NotificationPolicy that should be imported. Refer to the {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the NotificationPolicy to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "cloudflare_notification_policy", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/cloudflare/cloudflare/5.30.0/docs/resources/notification_policy cloudflare_notification_policy} Resource
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options NotificationPolicyConfig
  */
  public constructor(scope: Construct, id: string, config: NotificationPolicyConfig) {
    super(scope, id, {
      terraformResourceType: 'cloudflare_notification_policy',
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
    this._alertInterval = config.alertInterval;
    this._alertType = config.alertType;
    this._description = config.description;
    this._enabled = config.enabled;
    this._filters.internalValue = config.filters;
    this._mechanisms.internalValue = config.mechanisms;
    this._name = config.name;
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

  // alert_interval - computed: false, optional: true, required: false
  private _alertInterval?: string; 
  public get alertInterval() {
    return this.getStringAttribute('alert_interval');
  }
  public set alertInterval(value: string) {
    this._alertInterval = value;
  }
  public resetAlertInterval() {
    this._alertInterval = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get alertIntervalInput() {
    return this._alertInterval;
  }

  // alert_type - computed: false, optional: false, required: true
  private _alertType?: string; 
  public get alertType() {
    return this.getStringAttribute('alert_type');
  }
  public set alertType(value: string) {
    this._alertType = value;
  }
  // Temporarily expose input value. Use with caution.
  public get alertTypeInput() {
    return this._alertType;
  }

  // created - computed: true, optional: false, required: false
  public get created() {
    return this.getStringAttribute('created');
  }

  // description - computed: false, optional: true, required: false
  private _description?: string; 
  public get description() {
    return this.getStringAttribute('description');
  }
  public set description(value: string) {
    this._description = value;
  }
  public resetDescription() {
    this._description = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get descriptionInput() {
    return this._description;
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

  // filters - computed: true, optional: true, required: false
  private _filters = new NotificationPolicyFiltersOutputReference(this, "filters");
  public get filters() {
    return this._filters;
  }
  public putFilters(value: NotificationPolicyFilters) {
    this._filters.internalValue = value;
  }
  public resetFilters() {
    this._filters.internalValue = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get filtersInput() {
    return this._filters.internalValue;
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // mechanisms - computed: false, optional: false, required: true
  private _mechanisms = new NotificationPolicyMechanismsOutputReference(this, "mechanisms");
  public get mechanisms() {
    return this._mechanisms;
  }
  public putMechanisms(value: NotificationPolicyMechanisms) {
    this._mechanisms.internalValue = value;
  }
  // Temporarily expose input value. Use with caution.
  public get mechanismsInput() {
    return this._mechanisms.internalValue;
  }

  // modified - computed: true, optional: false, required: false
  public get modified() {
    return this.getStringAttribute('modified');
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

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      account_id: cdktn.stringToTerraform(this._accountId),
      alert_interval: cdktn.stringToTerraform(this._alertInterval),
      alert_type: cdktn.stringToTerraform(this._alertType),
      description: cdktn.stringToTerraform(this._description),
      enabled: cdktn.booleanToTerraform(this._enabled),
      filters: notificationPolicyFiltersToTerraform(this._filters.internalValue),
      mechanisms: notificationPolicyMechanismsToTerraform(this._mechanisms.internalValue),
      name: cdktn.stringToTerraform(this._name),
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
      alert_interval: {
        value: cdktn.stringToHclTerraform(this._alertInterval),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      alert_type: {
        value: cdktn.stringToHclTerraform(this._alertType),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      description: {
        value: cdktn.stringToHclTerraform(this._description),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      enabled: {
        value: cdktn.booleanToHclTerraform(this._enabled),
        isBlock: false,
        type: "simple",
        storageClassType: "boolean",
      },
      filters: {
        value: notificationPolicyFiltersToHclTerraform(this._filters.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "NotificationPolicyFilters",
      },
      mechanisms: {
        value: notificationPolicyMechanismsToHclTerraform(this._mechanisms.internalValue),
        isBlock: true,
        type: "struct",
        storageClassType: "NotificationPolicyMechanisms",
      },
      name: {
        value: cdktn.stringToHclTerraform(this._name),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
