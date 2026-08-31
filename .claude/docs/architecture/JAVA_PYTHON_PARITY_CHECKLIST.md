# JAVA → PYTHON PARITY CHECKLIST

Generated from git `c1cb18e` vs working tree Python.

## Summary (main sources only)

| status | count |
|--------|------:|
| ported | 515 |
| stub | 0 |
| missing | 0 |
| n/a-host | 12 |
| n/a-jpa | 0 |
| n/a-marker | 8 |
| n/a-test-only | 0 |

**Java main total:** 535  
**stub+missing (FAIL):** 0  

Excel Pro / `docs/excel-analysis/**` — out of scope (keep).

## Naming

Methods `camelCase`; class `PascalCase`; file `snake_case.py`. No snake+alias.

## Checklist

| zone | javaPath | pyPath | status | notes |
|------|----------|--------|--------|-------|
| uk.core | `uk.core/src/main/java/application/PlatformApplication.java` | `uk.core/src/main/python/application/PlatformApplication.py` | ported | colocated: uk.core/src/main/python/application/PlatformApplication.py; size=951 defs=1 |
| uk.core | `uk.core/src/main/java/application/config/PrimitiveValueClasspathScanner.java` | `uk.core/src/main/python/application/config/primitive_value_classpath_scanner.py` | ported | size=780 defs=3 |
| uk.core | `uk.core/src/main/java/application/config/web/WebStaticResourceConfiguration.java` | `uk.core/src/main/python/application/config/web/web_static_resource_configuration.py` | ported | size=546 defs=2 |
| uk.core | `uk.core/src/main/java/application/web/advice/ArcServerErrorProblemDetails.java` | `uk.core/src/main/python/application/web/advice/arc_server_error_problem_details.py` | ported | size=2022 defs=3 |
| uk.core | `uk.core/src/main/java/application/web/advice/WebExceptionHandler.java` | `uk.core/src/main/python/application/web/advice/web_exception_handler.py` | ported | size=1349 defs=3 |
| uk.core | `uk.core/src/main/java/application/web/api/HcShareFileWebService.java` | `uk.core/src/main/python/application/web/api/hc_share_file_web_service.py` | ported | size=619 defs=2 |
| uk.core | `uk.core/src/main/java/application/web/api/ImageEditorWebService.java` | `uk.core/src/main/python/application/web/api/image_editor_web_service.py` | ported | size=319 defs=1 |
| uk.core | `uk.core/src/main/java/application/web/api/LanguageChangeWebService.java` | `uk.core/src/main/python/application/web/api/language_change_web_service.py` | ported | size=471 defs=2 |
| uk.core | `uk.core/src/main/java/application/web/api/ServerTimeWebService.java` | `uk.core/src/main/python/application/web/api/server_time_web_service.py` | ported | size=369 defs=2 |
| uk.core | `uk.core/src/main/java/application/web/api/ShrInfraFileStorageWebService.java` | `uk.core/src/main/python/application/web/api/shr_infra_file_storage_web_service.py` | ported | size=1671 defs=7 |
| uk.core | `uk.core/src/main/java/application/web/navigation/WebAppId.java` | `uk.core/src/main/python/application/web/navigation/web_app_id.py` | ported | re-export size=2243 |
| uk.core | `uk.core/src/main/java/application/web/navigation/dto/NavigationGroupDto.java` | `uk.core/src/main/python/application/web/navigation/dto/navigation_group_dto.py` | ported | thin-complete size=395 java=259 |
| uk.core | `uk.core/src/main/java/application/web/navigation/dto/NavigationLinkDto.java` | `uk.core/src/main/python/application/web/navigation/dto/navigation_link_dto.py` | ported | thin-complete size=381 java=254 |
| uk.core | `uk.core/src/main/java/application/web/navigation/dto/NavigationMasterDto.java` | `uk.core/src/main/python/application/web/navigation/dto/navigation_master_dto.py` | ported | thin-complete size=351 java=225 |
| uk.core | `uk.core/src/main/java/application/web/navigation/dto/NavigationSubGroupDto.java` | `uk.core/src/main/python/application/web/navigation/dto/navigation_sub_group_dto.py` | ported | thin-complete size=398 java=261 |
| uk.core | `uk.core/src/main/java/application/web/navigation/dto/NavigationTreeDto.java` | `uk.core/src/main/python/application/web/navigation/dto/navigation_tree_dto.py` | ported | thin-complete size=1142 java=479 |
| uk.core | `uk.core/src/main/java/application/web/navigation/programs/Program.java` | `uk.core/src/main/python/application/web/navigation/programs/programs_manager.py` | ported | colocated: uk.core/src/main/python/application/web/navigation/programs/programs_manager.py; size=3700 defs=8 |
| uk.core | `uk.core/src/main/java/nts/arc/application/ApplicationInitializer.java` | `uk.core/src/main/python/nts/arc/application/application_initializer.py` | ported | size=1187 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/bean/SingletonBeansSoftCache.java` | `uk.core/src/main/python/nts/arc/bean/singleton_beans_soft_cache.py` | ported | size=755 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/collection/CollectionEnumerator.java` | `uk.core/src/main/python/nts/arc/collection/collection_enumerator.py` | ported | size=1686 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/collection/CollectionUtil.java` | `uk.core/src/main/python/nts/arc/collection/collection_util.py` | ported | size=1904 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/collection/IteratorUtil.java` | `uk.core/src/main/python/nts/arc/collection/iterator_util.py` | ported | size=4138 defs=22 |
| uk.core | `uk.core/src/main/java/nts/arc/collection/KeyObjectHashMap.java` | `uk.core/src/main/python/nts/arc/collection/key_object_hash_map.py` | ported | size=2185 defs=8 |
| uk.core | `uk.core/src/main/java/nts/arc/collection/ListHashMap.java` | `uk.core/src/main/python/nts/arc/collection/list_hash_map.py` | ported | size=694 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/collection/StreamWrapper.java` | `uk.core/src/main/python/nts/arc/collection/stream_wrapper.py` | ported | size=1311 defs=10 |
| uk.core | `uk.core/src/main/java/nts/arc/config/InitializeWhenDeploy.java` | `uk.core/src/main/python/nts/arc/config/initialize_when_deploy.py` | ported | thin-complete size=258 java=91 |
| uk.core | `uk.core/src/main/java/nts/arc/constants/DefaultSettingKeys.java` | `uk.core/src/main/python/nts/arc/constants/default_setting_keys.py` | ported | thin-complete size=347 java=297 |
| uk.core | `uk.core/src/main/java/nts/arc/context/AppContext.java` | `uk.core/src/main/python/nts/arc/context/app_context.py` | ported | size=4300 defs=19 |
| uk.core | `uk.core/src/main/java/nts/arc/context/AppContextFilter.java` | `uk.core/src/main/python/nts/arc/context/app_context_filter.py` | ported | size=2055 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/context/AppContextKeys.java` | `uk.core/src/main/python/nts/arc/context/app_context_keys.py` | ported | size=637 defs=1 |
| uk.core | `uk.core/src/main/java/nts/arc/context/AppContextResolver.java` | `uk.core/src/main/python/nts/arc/context/app_context_resolver.py` | ported | size=7912 defs=12 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/GeneralDateTimeFakeWebService.java` | `uk.core/src/main/python/nts/arc/diagnose/general_date_time_fake_web_service.py` | ported | size=613 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/PrintStackTrace.java` | `uk.core/src/main/python/nts/arc/diagnose/print_stack_trace.py` | ported | thin-complete size=332 java=373 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/ThreadNaming.java` | `uk.core/src/main/python/nts/arc/diagnose/thread_naming.py` | ported | size=772 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/observability/ArcMdcKeys.java` | `uk.core/src/main/python/nts/arc/diagnose/observability/arc_mdc_keys.py` | ported | thin-complete size=324 java=337 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/observability/ArcObservabilityFilter.java` | `uk.core/src/main/python/nts/arc/diagnose/observability/arc_observability_filter.py` | ported | size=1466 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/observability/ArcRequestMdcSupport.java` | `uk.core/src/main/python/nts/arc/diagnose/observability/arc_request_mdc_support.py` | ported | size=1401 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/observability/HttpRequestMetricsRecorder.java` | `uk.core/src/main/python/nts/arc/diagnose/observability/http_request_metrics_recorder.py` | ported | size=685 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/observability/HttpRequestUriNormalizer.java` | `uk.core/src/main/python/nts/arc/diagnose/observability/http_request_uri_normalizer.py` | ported | size=994 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/performance/responsetime/aggregate/AggregatePeriod.java` | `uk.core/src/main/python/nts/arc/diagnose/performance/responsetime/aggregate/aggregate_period.py` | ported | size=912 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/performance/responsetime/aggregate/LoggerContext.java` | `uk.core/src/main/python/nts/arc/diagnose/performance/responsetime/aggregate/logger_context.py` | ported | thin-complete size=1088 java=220 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/performance/responsetime/aggregate/RequestTarget.java` | `uk.core/src/main/python/nts/arc/diagnose/performance/responsetime/aggregate/request_target.py` | ported | thin-complete size=324 java=391 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/performance/responsetime/aggregate/ResponseTime.java` | `uk.core/src/main/python/nts/arc/diagnose/performance/responsetime/aggregate/response_time.py` | ported | size=912 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/performance/responsetime/aggregate/ResponseTimeAggregateFilter.java` | `uk.core/src/main/python/nts/arc/diagnose/performance/responsetime/aggregate/response_time_aggregate_filter.py` | ported | size=1156 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/performance/responsetime/aggregate/ResponseTimeAggregation.java` | `uk.core/src/main/python/nts/arc/diagnose/performance/responsetime/aggregate/response_time_aggregation.py` | ported | size=815 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/performance/responsetime/aggregate/ResponseTimeCollector.java` | `uk.core/src/main/python/nts/arc/diagnose/performance/responsetime/aggregate/response_time_collector.py` | ported | size=645 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/performance/responsetime/aggregate/ResponseTimes.java` | `uk.core/src/main/python/nts/arc/diagnose/performance/responsetime/aggregate/response_times.py` | ported | size=722 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/performance/responsetime/aggregate/logfile/PerformanceLogDirectory.java` | `uk.core/src/main/python/nts/arc/diagnose/performance/responsetime/aggregate/logfile/performance_log_directory.py` | ported | size=497 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/performance/responsetime/aggregate/logfile/PerformanceLogFile.java` | `uk.core/src/main/python/nts/arc/diagnose/performance/responsetime/aggregate/logfile/performance_log_file.py` | ported | size=645 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/performance/responsetime/aggregate/logfile/PerformanceLogKeeper.java` | `uk.core/src/main/python/nts/arc/diagnose/performance/responsetime/aggregate/logfile/performance_log_keeper.py` | ported | size=820 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/rewrite/DynamicRewrite.java` | `uk.core/src/main/python/nts/arc/diagnose/rewrite/dynamic_rewrite.py` | ported | size=461 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/rewrite/DynamicRewriteWebService.java` | `uk.core/src/main/python/nts/arc/diagnose/rewrite/dynamic_rewrite_web_service.py` | ported | size=599 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/stopwatch/Stopwatch.java` | `uk.core/src/main/python/nts/arc/diagnose/stopwatch/stopwatch.py` | ported | size=2744 defs=12 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/stopwatch/concurrent/ConcurrentStopwatch.java` | `uk.core/src/main/python/nts/arc/diagnose/stopwatch/concurrent/concurrent_stopwatch.py` | ported | size=1709 defs=7 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/stopwatch/concurrent/ConcurrentStopwatches.java` | `uk.core/src/main/python/nts/arc/diagnose/stopwatch/concurrent/concurrent_stopwatches.py` | ported | size=830 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/stopwatch/embed/EmbedStopwatch.java` | `uk.core/src/main/python/nts/arc/diagnose/stopwatch/embed/embed_stopwatch.py` | ported | size=779 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/stopwatch/embed/EmbedStopwatchScopeFilter.java` | `uk.core/src/main/python/nts/arc/diagnose/stopwatch/embed/embed_stopwatch_scope_filter.py` | ported | size=683 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/diagnose/stopwatch/embed/EmbedStopwatchWebService.java` | `uk.core/src/main/python/nts/arc/diagnose/stopwatch/embed/embed_stopwatch_web_service.py` | ported | size=406 defs=1 |
| uk.core | `uk.core/src/main/java/nts/arc/enums/EnumAdaptor.java` | `uk.core/src/main/python/nts/arc/enums/enum_adaptor.py` | ported | size=2517 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/enums/EnumConstant.java` | `uk.core/src/main/python/nts/arc/enums/enum_constant.py` | ported | thin-complete size=357 java=107 |
| uk.core | `uk.core/src/main/java/nts/arc/error/BundledBusinessException.java` | `uk.core/src/main/python/nts/arc/error/bundled_business_exception.py` | ported | re-export → uk.core/src/main/python/nts/arc/error/business_exception.py |
| uk.core | `uk.core/src/main/java/nts/arc/error/BusinessException.java` | `uk.core/src/main/python/nts/arc/error/business_exception.py` | ported | size=5435 defs=20 |
| uk.core | `uk.core/src/main/java/nts/arc/error/ErrorMessage.java` | `uk.core/src/main/python/nts/arc/error/error_message.py` | ported | thin-complete size=1118 java=176 |
| uk.core | `uk.core/src/main/java/nts/arc/error/ErrorMessageId.java` | `uk.core/src/main/python/nts/arc/error/error_message_id.py` | ported | thin-complete size=401 java=170 |
| uk.core | `uk.core/src/main/java/nts/arc/error/I18NErrorMessage.java` | `uk.core/src/main/python/nts/arc/error/i18n_error_message.py` | ported | re-export → uk.core/src/main/python/nts/arc/error/error_message.py |
| uk.core | `uk.core/src/main/java/nts/arc/error/OptimisticLockException.java` | `uk.core/src/main/python/nts/arc/error/optimistic_lock_exception.py` | ported | size=1116 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/error/RawErrorMessage.java` | `uk.core/src/main/python/nts/arc/error/raw_error_message.py` | ported | re-export → uk.core/src/main/python/nts/arc/error/error_message.py |
| uk.core | `uk.core/src/main/java/nts/arc/error/ThrowableAnalyzer.java` | `uk.core/src/main/python/nts/arc/error/throwable_analyzer.py` | ported | size=1413 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/file/archive/ArchiveFormat.java` | `uk.core/src/main/python/nts/arc/file/archive/archive_format.py` | ported | thin-complete size=153 java=70 |
| uk.core | `uk.core/src/main/java/nts/arc/file/archive/ExtractStatus.java` | `uk.core/src/main/python/nts/arc/file/archive/extract_status.py` | ported | thin-complete size=511 java=487 |
| uk.core | `uk.core/src/main/java/nts/arc/file/archive/FileArchiver.java` | `uk.core/src/main/python/nts/arc/file/archive/file_archiver.py` | ported | size=2097 defs=7 |
| uk.core | `uk.core/src/main/java/nts/arc/file/archive/zip/ZipFileArchiver.java` | `uk.core/src/main/python/nts/arc/file/archive/zip/zip_file_archiver.py` | ported | size=1885 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/file/mime/FileUtil.java` | `uk.core/src/main/python/nts/arc/file/mime/file_util.py` | ported | size=1496 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/file/mime/MimeTypeUtil.java` | `uk.core/src/main/python/nts/arc/file/mime/mime_type_util.py` | ported | size=426 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/I18NResources.java` | `uk.core/src/main/python/nts/arc/i18n/i18n_resources.py` | ported | thin-complete size=816 java=441 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/I18NText.java` | `uk.core/src/main/python/nts/arc/i18n/i18n_text.py` | ported | size=2762 defs=12 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/I18NTextParameter.java` | `uk.core/src/main/python/nts/arc/i18n/i18n_text_parameter.py` | ported | thin-complete size=220 java=85 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/IdI18NTextParameter.java` | `uk.core/src/main/python/nts/arc/i18n/id_i18n_text_parameter.py` | ported | thin-complete size=305 java=285 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/LanguageConsts.java` | `uk.core/src/main/python/nts/arc/i18n/language_consts.py` | ported | thin-complete size=436 java=352 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/RawI18NTextParameter.java` | `uk.core/src/main/python/nts/arc/i18n/raw_i18n_text_parameter.py` | ported | thin-complete size=275 java=295 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/format/DateTimeFormatDef.java` | `uk.core/src/main/python/nts/arc/i18n/format/date_time_format_def.py` | ported | size=860 defs=0 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/format/DateTimeFormatProvider.java` | `uk.core/src/main/python/nts/arc/i18n/format/date_time_format_provider.py` | ported | thin-complete size=806 java=438 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/format/DateTimeTranscoder.java` | `uk.core/src/main/python/nts/arc/i18n/format/date_time_transcoder.py` | ported | size=5168 defs=21 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/format/DateTimeTranscoderJP.java` | `uk.core/src/main/python/nts/arc/i18n/format/date_time_transcoder_jp.py` | ported | thin-complete size=366 java=289 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/format/DateTimeTranscoderUS.java` | `uk.core/src/main/python/nts/arc/i18n/format/date_time_transcoder_us.py` | ported | thin-complete size=366 java=303 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/format/IllegalDateTimeFormatException.java` | `uk.core/src/main/python/nts/arc/i18n/format/illegal_date_time_format_exception.py` | ported | thin-complete size=473 java=421 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/I18NResourceContentProcessor.java` | `uk.core/src/main/python/nts/arc/i18n/resource/i18n_resource_content_processor.py` | ported | size=2039 defs=8 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/I18NResourceType.java` | `uk.core/src/main/python/nts/arc/i18n/resource/i18n_resource_type.py` | ported | thin-complete size=450 java=447 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/I18NResourcesCustomized.java` | `uk.core/src/main/python/nts/arc/i18n/resource/i18n_resources_customized.py` | ported | size=2815 defs=8 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/I18NResourcesDefault.java` | `uk.core/src/main/python/nts/arc/i18n/resource/i18n_resources_default.py` | ported | size=1995 defs=8 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/LanguageMasterDto.java` | `uk.core/src/main/python/nts/arc/i18n/resource/language_master_dto.py` | ported | thin-complete size=492 java=155 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/LanguageMasterRepository.java` | `uk.core/src/main/python/nts/arc/i18n/resource/language_master_repository.py` | ported | thin-complete size=349 java=153 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/PlatformI18nResources.java` | `uk.core/src/main/python/nts/arc/i18n/resource/platform_i18n_resources.py` | ported | size=3457 defs=9 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/container/CustomizedI18NResourceContainers.java` | `uk.core/src/main/python/nts/arc/i18n/resource/container/customized_i18n_resource_containers.py` | ported | size=1582 defs=7 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/container/I18NResourceContainer.java` | `uk.core/src/main/python/nts/arc/i18n/resource/container/i18n_resource_container.py` | ported | size=2357 defs=11 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/container/I18NResourceItem.java` | `uk.core/src/main/python/nts/arc/i18n/resource/container/i18n_resource_item.py` | ported | thin-complete size=405 java=271 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/container/I18NResourcesRepository.java` | `uk.core/src/main/python/nts/arc/i18n/resource/container/i18n_resources_repository.py` | ported | size=621 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/container/MessageResourceItem.java` | `uk.core/src/main/python/nts/arc/i18n/resource/container/message_resource_item.py` | ported | thin-complete size=514 java=420 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/container/ProgramResourceItem.java` | `uk.core/src/main/python/nts/arc/i18n/resource/container/program_resource_item.py` | ported | size=603 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/data/CisctI18NResource.java` | `uk.core/src/main/python/nts/arc/i18n/resource/data/cisct_i18n_resource.py` | ported | size=378 defs=0 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/data/CisctI18NResourcePK.java` | `uk.core/src/main/python/nts/arc/i18n/resource/data/cisct_i18n_resource_pk.py` | ported | re-export → uk.core/src/main/python/nts/arc/i18n/resource/data/cisct_i18n_resource.py |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/data/CisdtI18NResourceVer.java` | `uk.core/src/main/python/nts/arc/i18n/resource/data/cisdt_i18n_resource_ver.py` | ported | size=362 defs=0 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/data/CisdtI18NResourceVerPK.java` | `uk.core/src/main/python/nts/arc/i18n/resource/data/cisdt_i18n_resource_ver_pk.py` | ported | re-export → uk.core/src/main/python/nts/arc/i18n/resource/data/cisdt_i18n_resource_ver.py |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/data/CismtI18NResourceCus.java` | `uk.core/src/main/python/nts/arc/i18n/resource/data/cismt_i18n_resource_cus.py` | ported | size=388 defs=0 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/data/CismtI18NResourceCusPK.java` | `uk.core/src/main/python/nts/arc/i18n/resource/data/cismt_i18n_resource_cus_pk.py` | ported | re-export → uk.core/src/main/python/nts/arc/i18n/resource/data/cismt_i18n_resource_cus.py |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/data/JpaI18NResourcesRepository.java` | `uk.core/src/main/python/nts/arc/i18n/resource/data/jpa_i18n_resources_repository.py` | ported | size=928 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/data/LanguageMaster.java` | `uk.core/src/main/python/nts/arc/i18n/resource/data/language_master.py` | ported | size=1769 defs=9 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/data/LanguageMasterRepositoryImpl.java` | `uk.core/src/main/python/nts/arc/i18n/resource/data/language_master_repository_impl.py` | ported | size=683 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/web/I18nScreenScriptBuilder.java` | `uk.core/src/main/python/nts/arc/i18n/resource/web/i18n_screen_script_builder.py` | ported | size=540 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/web/webapi/I18NResourcesWebService.java` | `uk.core/src/main/python/nts/arc/i18n/resource/web/webapi/i18n_resources_web_service.py` | ported | size=683 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/i18n/resource/web/webapi/LanguageWebService.java` | `uk.core/src/main/python/nts/arc/i18n/resource/web/webapi/language_web_service.py` | ported | size=974 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/app/command/JavaTypeResult.java` | `uk.core/src/main/python/nts/arc/layer/app/command/java_type_result.py` | ported | thin-complete size=330 java=146 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/app/file/storage/FileStorage.java` | `uk.core/src/main/python/nts/arc/layer/app/file/storage/file_storage.py` | ported | size=634 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/app/file/storage/StoredFileInfo.java` | `uk.core/src/main/python/nts/arc/layer/app/file/storage/stored_file_info.py` | ported | size=2354 defs=8 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/dom/AggregateRoot.java` | `uk.core/src/main/python/nts/arc/layer/dom/aggregate_root.py` | ported | size=1237 defs=6 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/dom/DomainObject.java` | `uk.core/src/main/python/nts/arc/layer/dom/domain_object.py` | ported | thin-complete size=294 java=293 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/dom/domainevent/DomainEvent.java` | `uk.core/src/main/python/nts/arc/layer/dom/domainevent/domain_event.py` | ported | thin-complete size=867 java=206 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/dom/domainevent/DomainEventPublisher.java` | `uk.core/src/main/python/nts/arc/layer/dom/domainevent/domain_event_publisher.py` | ported | thin-complete size=360 java=160 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/dom/domainevent/DomainEventPublisherHolder.java` | `uk.core/src/main/python/nts/arc/layer/dom/domainevent/domain_event_publisher_holder.py` | ported | size=948 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/dom/domainevent/DomainEventSubscriber.java` | `uk.core/src/main/python/nts/arc/layer/dom/domainevent/domain_event_subscriber.py` | ported | thin-complete size=683 java=360 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/dom/domainevent/internal/DefaultDomainEventPublisher.java` | `uk.core/src/main/python/nts/arc/layer/dom/domainevent/internal/default_domain_event_publisher.py` | ported | size=1368 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/data/DbConsts.java` | `uk.core/src/main/python/nts/arc/layer/infra/data/db_consts.py` | ported | thin-complete size=236 java=135 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/data/DefaultEntityManagerLoader.java` | `uk.core/src/main/python/nts/arc/layer/infra/data/default_entity_manager_loader.py` | ported | thin-complete size=324 java=423 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/data/EntityManagerLoader.java` | `uk.core/src/main/python/nts/arc/layer/infra/data/entity_manager_loader.py` | ported | thin-complete size=250 java=158 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/data/JpaRepository.java` | `uk.core/src/main/python/nts/arc/layer/infra/data/jpa_repository.py` | ported | size=2561 defs=11 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/data/command/CommandProxy.java` | `uk.core/src/main/python/nts/arc/layer/infra/data/command/command_proxy.py` | ported | size=2334 defs=7 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/data/entity/ContractTenantJpaEntity.java` | `uk.core/src/main/python/nts/arc/layer/infra/data/entity/contract_tenant_jpa_entity.py` | ported | size=899 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/data/entity/JpaEntity.java` | `uk.core/src/main/python/nts/arc/layer/infra/data/entity/jpa_entity.py` | ported | size=1683 defs=8 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/data/entity/TenantJpaEntity.java` | `uk.core/src/main/python/nts/arc/layer/infra/data/entity/tenant_jpa_entity.py` | ported | size=1653 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/data/entity/type/GeneralDateTimeToDBConverter.java` | `uk.core/src/main/python/nts/arc/layer/infra/data/entity/type/general_date_time_to_db_converter.py` | ported | size=912 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/data/entity/type/GeneralDateToDBConverter.java` | `uk.core/src/main/python/nts/arc/layer/infra/data/entity/type/general_date_to_db_converter.py` | ported | size=1174 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/data/helper/CharPrimitiveValueMapper.java` | `uk.core/src/main/python/nts/arc/layer/infra/data/helper/char_primitive_value_mapper.py` | ported | size=594 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/data/helper/CharTypeUtil.java` | `uk.core/src/main/python/nts/arc/layer/infra/data/helper/char_type_util.py` | ported | size=631 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/data/helper/JPAHelper.java` | `uk.core/src/main/python/nts/arc/layer/infra/data/helper/jpa_helper.py` | ported | thin-complete size=250 java=109 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/data/helper/JpaEntityMetadata.java` | `uk.core/src/main/python/nts/arc/layer/infra/data/helper/jpa_entity_metadata.py` | ported | size=691 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/data/helper/JpaEntityUtil.java` | `uk.core/src/main/python/nts/arc/layer/infra/data/helper/jpa_entity_util.py` | ported | size=636 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/data/helper/TenantJpaHelper.java` | `uk.core/src/main/python/nts/arc/layer/infra/data/helper/tenant_jpa_helper.py` | ported | size=325 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/data/jdbc/JdbcResultSetWrapper.java` | `uk.core/src/main/python/nts/arc/layer/infra/data/jdbc/jdbc_result_set_wrapper.py` | ported | size=809 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/data/query/DBCharPaddingAs.java` | `uk.core/src/main/python/nts/arc/layer/infra/data/query/db_char_padding_as.py` | ported | size=1348 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/data/query/EntitySelect.java` | `uk.core/src/main/python/nts/arc/layer/infra/data/query/entity_select.py` | ported | size=701 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/data/query/QueryHint.java` | `uk.core/src/main/python/nts/arc/layer/infra/data/query/query_hint.py` | ported | size=5538 defs=24 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/data/query/QueryProxy.java` | `uk.core/src/main/python/nts/arc/layer/infra/data/query/query_proxy.py` | ported | size=1179 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/data/query/TypedQueryWrapper.java` | `uk.core/src/main/python/nts/arc/layer/infra/data/query/typed_query_wrapper.py` | ported | size=982 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/file/storage/DefaultFileStorage.java` | `uk.core/src/main/python/nts/arc/layer/infra/file/storage/default_file_storage.py` | ported | size=3300 defs=7 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/file/storage/FileGateWebService.java` | `uk.core/src/main/python/nts/arc/layer/infra/file/storage/file_gate_web_service.py` | ported | size=1343 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/file/storage/InMemoryStoredFileInfoRepository.java` | `uk.core/src/main/python/nts/arc/layer/infra/file/storage/in_memory_stored_file_info_repository.py` | ported | size=1399 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/file/storage/LocalStoredFileStreamService.java` | `uk.core/src/main/python/nts/arc/layer/infra/file/storage/local_stored_file_stream_service.py` | ported | size=2089 defs=9 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/file/storage/StoredFileInfoRepository.java` | `uk.core/src/main/python/nts/arc/layer/infra/file/storage/stored_file_info_repository.py` | ported | thin-complete size=746 java=373 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/file/storage/StoredFileStreamService.java` | `uk.core/src/main/python/nts/arc/layer/infra/file/storage/stored_file_stream_service.py` | ported | size=1052 defs=6 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/file/temp/ApplicationTemporaryFile.java` | `uk.core/src/main/python/nts/arc/layer/infra/file/temp/application_temporary_file.py` | ported | size=1516 defs=8 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/infra/file/temp/ApplicationTemporaryFileFactory.java` | `uk.core/src/main/python/nts/arc/layer/infra/file/temp/application_temporary_file_factory.py` | ported | size=889 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/HttpRequestHolder.java` | `uk.core/src/main/python/nts/arc/layer/ws/http_request_holder.py` | ported | size=462 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/exception/BundledServerBusinessError.java` | `uk.core/src/main/python/nts/arc/layer/ws/exception/bundled_server_business_error.py` | ported | size=815 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/exception/DeadLockError.java` | `uk.core/src/main/python/nts/arc/layer/ws/exception/dead_lock_error.py` | ported | size=678 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/exception/NotFoundException.java` | `uk.core/src/main/python/nts/arc/layer/ws/exception/not_found_exception.py` | ported | thin-complete size=355 java=367 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/exception/OptimisticLockError.java` | `uk.core/src/main/python/nts/arc/layer/ws/exception/optimistic_lock_error.py` | ported | thin-complete size=549 java=417 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/exception/ServerBusinessError.java` | `uk.core/src/main/python/nts/arc/layer/ws/exception/server_business_error.py` | ported | size=1049 defs=6 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/exception/ServerError.java` | `uk.core/src/main/python/nts/arc/layer/ws/exception/server_error.py` | ported | size=1158 defs=6 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/exception/WebApiError.java` | `uk.core/src/main/python/nts/arc/layer/ws/exception/web_api_error.py` | ported | size=1002 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/json/ArcJacksonModuleFactory.java` | `uk.core/src/main/python/nts/arc/layer/ws/json/arc_jackson_module_factory.py` | ported | size=383 defs=1 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/json/JacksonUtil.java` | `uk.core/src/main/python/nts/arc/layer/ws/json/jackson_util.py` | ported | size=350 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/json/serializer/EnumDeserializer.java` | `uk.core/src/main/python/nts/arc/layer/ws/json/serializer/enum_deserializer.py` | ported | size=858 defs=1 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/json/serializer/EnumObject.java` | `uk.core/src/main/python/nts/arc/layer/ws/json/serializer/enum_object.py` | ported | thin-complete size=268 java=304 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/json/serializer/EnumSerializer.java` | `uk.core/src/main/python/nts/arc/layer/ws/json/serializer/enum_serializer.py` | ported | size=486 defs=1 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/json/serializer/GeneralDateDeserializer.java` | `uk.core/src/main/python/nts/arc/layer/ws/json/serializer/general_date_deserializer.py` | ported | size=385 defs=1 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/json/serializer/GeneralDateSerializer.java` | `uk.core/src/main/python/nts/arc/layer/ws/json/serializer/general_date_serializer.py` | ported | size=626 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/json/serializer/GeneralDateTimeDeserializer.java` | `uk.core/src/main/python/nts/arc/layer/ws/json/serializer/general_date_time_deserializer.py` | ported | size=412 defs=1 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/json/serializer/GeneralDateTimeSerializer.java` | `uk.core/src/main/python/nts/arc/layer/ws/json/serializer/general_date_time_serializer.py` | ported | size=605 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/preprocess/HttpContextHolder.java` | `uk.core/src/main/python/nts/arc/layer/ws/preprocess/http_context_holder.py` | ported | size=689 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/preprocess/RequestFilterChain.java` | `uk.core/src/main/python/nts/arc/layer/ws/preprocess/request_filter_chain.py` | ported | size=521 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/preprocess/RequestFilterMap.java` | `uk.core/src/main/python/nts/arc/layer/ws/preprocess/request_filter_map.py` | ported | size=747 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/preprocess/RequestFilterMapping.java` | `uk.core/src/main/python/nts/arc/layer/ws/preprocess/request_filter_mapping.py` | ported | size=509 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/preprocess/RequestPreProcessor.java` | `uk.core/src/main/python/nts/arc/layer/ws/preprocess/request_pre_processor.py` | ported | size=622 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/layer/ws/preprocess/filters/RequestPerformanceDiagnose.java` | `uk.core/src/main/python/nts/arc/layer/ws/preprocess/filters/request_performance_diagnose.py` | ported | size=799 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/misc/DeepClonable.java` | `uk.core/src/main/python/nts/arc/misc/deep_clonable.py` | ported | thin-complete size=401 java=80 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/ComparablePrimitiveValue.java` | `uk.core/src/main/python/nts/arc/primitive/comparable_primitive_value.py` | ported | size=1434 defs=7 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/DecimalPrimitiveValue.java` | `uk.core/src/main/python/nts/arc/primitive/decimal_primitive_value.py` | ported | thin-complete size=414 java=422 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/HalfIntegerPrimitiveValue.java` | `uk.core/src/main/python/nts/arc/primitive/half_integer_primitive_value.py` | ported | size=477 defs=1 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/IntegerPrimitiveValue.java` | `uk.core/src/main/python/nts/arc/primitive/integer_primitive_value.py` | ported | thin-complete size=346 java=381 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/LongPrimitiveValue.java` | `uk.core/src/main/python/nts/arc/primitive/long_primitive_value.py` | ported | thin-complete size=340 java=363 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/PrimitiveValue.java` | `uk.core/src/main/python/nts/arc/primitive/primitive_value.py` | ported | thin-complete size=264 java=137 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/PrimitiveValueBase.java` | `uk.core/src/main/python/nts/arc/primitive/primitive_value_base.py` | ported | size=1186 defs=7 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/PrimitiveValueConstraintException.java` | `uk.core/src/main/python/nts/arc/primitive/primitive_value_constraint_exception.py` | ported | size=872 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/PrimitiveValueUtil.java` | `uk.core/src/main/python/nts/arc/primitive/primitive_value_util.py` | ported | size=1045 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/StringPrimitiveValue.java` | `uk.core/src/main/python/nts/arc/primitive/string_primitive_value.py` | ported | size=622 defs=1 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/TimeAsMinutesPrimitiveValue.java` | `uk.core/src/main/python/nts/arc/primitive/time_as_minutes_primitive_value.py` | ported | size=371 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/TimeAsSecondsPrimitiveValue.java` | `uk.core/src/main/python/nts/arc/primitive/time_as_seconds_primitive_value.py` | ported | size=454 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/TimeClockPrimitiveValue.java` | `uk.core/src/main/python/nts/arc/primitive/time_clock_primitive_value.py` | ported | size=561 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/TimeClockWithSecondsPrimitiveValue.java` | `uk.core/src/main/python/nts/arc/primitive/time_clock_with_seconds_primitive_value.py` | ported | size=684 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/TimeDurationPrimitiveValue.java` | `uk.core/src/main/python/nts/arc/primitive/time_duration_primitive_value.py` | ported | size=519 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/ZeroPaddedCode.java` | `uk.core/src/main/python/nts/arc/primitive/zero_padded_code.py` | ported | thin-complete size=413 java=292 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/constraint/CharType.java` | `uk.core/src/main/python/nts/arc/primitive/constraint/char_type.py` | ported | thin-complete size=335 java=176 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/constraint/ConstraintValidator.java` | `uk.core/src/main/python/nts/arc/primitive/constraint/constraint_validator.py` | ported | thin-complete size=233 java=361 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/constraint/DecimalMantissaMaxLength.java` | `uk.core/src/main/python/nts/arc/primitive/constraint/decimal_mantissa_max_length.py` | ported | thin-complete size=814 java=463 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/constraint/DecimalMaxValue.java` | `uk.core/src/main/python/nts/arc/primitive/constraint/decimal_max_value.py` | ported | thin-complete size=599 java=429 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/constraint/DecimalMinValue.java` | `uk.core/src/main/python/nts/arc/primitive/constraint/decimal_min_value.py` | ported | thin-complete size=599 java=429 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/constraint/DecimalRange.java` | `uk.core/src/main/python/nts/arc/primitive/constraint/decimal_range.py` | ported | thin-complete size=754 java=447 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/constraint/HalfIntegerMaxValue.java` | `uk.core/src/main/python/nts/arc/primitive/constraint/half_integer_max_value.py` | ported | thin-complete size=611 java=441 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/constraint/HalfIntegerMinValue.java` | `uk.core/src/main/python/nts/arc/primitive/constraint/half_integer_min_value.py` | ported | thin-complete size=611 java=441 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/constraint/HalfIntegerRange.java` | `uk.core/src/main/python/nts/arc/primitive/constraint/half_integer_range.py` | ported | thin-complete size=717 java=459 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/constraint/IntegerMaxValue.java` | `uk.core/src/main/python/nts/arc/primitive/constraint/integer_max_value.py` | ported | thin-complete size=605 java=426 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/constraint/IntegerMinValue.java` | `uk.core/src/main/python/nts/arc/primitive/constraint/integer_min_value.py` | ported | thin-complete size=605 java=426 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/constraint/IntegerRange.java` | `uk.core/src/main/python/nts/arc/primitive/constraint/integer_range.py` | ported | thin-complete size=655 java=441 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/constraint/LongMaxValue.java` | `uk.core/src/main/python/nts/arc/primitive/constraint/long_max_value.py` | ported | thin-complete size=590 java=418 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/constraint/LongMinValue.java` | `uk.core/src/main/python/nts/arc/primitive/constraint/long_min_value.py` | ported | thin-complete size=590 java=418 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/constraint/LongRange.java` | `uk.core/src/main/python/nts/arc/primitive/constraint/long_range.py` | ported | thin-complete size=646 java=434 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/constraint/Msg.java` | `uk.core/src/main/python/nts/arc/primitive/constraint/msg.py` | ported | thin-complete size=249 java=312 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/constraint/PrimitiveValueConstraintPackage.java` | `uk.core/src/main/python/nts/arc/primitive/constraint/primitive_value_constraint_package.py` | ported | thin-complete size=886 java=189 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/constraint/StringCharType.java` | `uk.core/src/main/python/nts/arc/primitive/constraint/string_char_type.py` | ported | thin-complete size=256 java=438 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/constraint/StringMaxLength.java` | `uk.core/src/main/python/nts/arc/primitive/constraint/string_max_length.py` | ported | thin-complete size=616 java=436 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/constraint/TimeMaxValue.java` | `uk.core/src/main/python/nts/arc/primitive/constraint/time_max_value.py` | ported | thin-complete size=590 java=420 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/constraint/TimeMinValue.java` | `uk.core/src/main/python/nts/arc/primitive/constraint/time_min_value.py` | ported | thin-complete size=590 java=420 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/constraint/TimeRange.java` | `uk.core/src/main/python/nts/arc/primitive/constraint/time_range.py` | ported | thin-complete size=696 java=438 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/validator/DecimalMantissaMaxLengthValidator.java` | `uk.core/src/main/python/nts/arc/primitive/validator/decimal_mantissa_max_length_validator.py` | ported | size=500 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/validator/DecimalMaxValidator.java` | `uk.core/src/main/python/nts/arc/primitive/validator/decimal_max_validator.py` | ported | size=472 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/validator/DecimalMinValidator.java` | `uk.core/src/main/python/nts/arc/primitive/validator/decimal_min_validator.py` | ported | size=472 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/validator/DecimalRangeValidator.java` | `uk.core/src/main/python/nts/arc/primitive/validator/decimal_range_validator.py` | ported | size=476 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/validator/HalfIntegerMaxValidator.java` | `uk.core/src/main/python/nts/arc/primitive/validator/half_integer_max_validator.py` | ported | size=480 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/validator/HalfIntegerMinValidator.java` | `uk.core/src/main/python/nts/arc/primitive/validator/half_integer_min_validator.py` | ported | size=480 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/validator/HalfIntegerRangeValidator.java` | `uk.core/src/main/python/nts/arc/primitive/validator/half_integer_range_validator.py` | ported | size=484 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/validator/IntegerMaxValidator.java` | `uk.core/src/main/python/nts/arc/primitive/validator/integer_max_validator.py` | ported | size=470 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/validator/IntegerMinValidator.java` | `uk.core/src/main/python/nts/arc/primitive/validator/integer_min_validator.py` | ported | size=470 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/validator/IntegerRangeValidator.java` | `uk.core/src/main/python/nts/arc/primitive/validator/integer_range_validator.py` | ported | size=474 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/validator/LongMaxValidator.java` | `uk.core/src/main/python/nts/arc/primitive/validator/long_max_validator.py` | ported | size=464 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/validator/LongMinValidator.java` | `uk.core/src/main/python/nts/arc/primitive/validator/long_min_validator.py` | ported | size=464 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/validator/LongRangeValidator.java` | `uk.core/src/main/python/nts/arc/primitive/validator/long_range_validator.py` | ported | size=468 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/validator/PrimitiveValueValidator.java` | `uk.core/src/main/python/nts/arc/primitive/validator/primitive_value_validator.py` | ported | thin-complete size=250 java=244 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/validator/StringCharTypeValidator.java` | `uk.core/src/main/python/nts/arc/primitive/validator/string_char_type_validator.py` | ported | size=1252 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/validator/StringMaxLengthValidator.java` | `uk.core/src/main/python/nts/arc/primitive/validator/string_max_length_validator.py` | ported | size=480 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/validator/TimeMaxValidator.java` | `uk.core/src/main/python/nts/arc/primitive/validator/time_max_validator.py` | ported | size=464 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/validator/TimeMinValidator.java` | `uk.core/src/main/python/nts/arc/primitive/validator/time_min_validator.py` | ported | size=464 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/primitive/validator/TimeRangeValidator.java` | `uk.core/src/main/python/nts/arc/primitive/validator/time_range_validator.py` | ported | size=468 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/reflection/AnnotationUtil.java` | `uk.core/src/main/python/nts/arc/reflection/annotation_util.py` | ported | size=1062 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/reflection/ArcFieldHandles.java` | `uk.core/src/main/python/nts/arc/reflection/arc_field_handles.py` | ported | size=418 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/reflection/Decapsulation.java` | `uk.core/src/main/python/nts/arc/reflection/decapsulation.py` | ported | size=707 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/reflection/FieldAccess.java` | `uk.core/src/main/python/nts/arc/reflection/field_access.py` | ported | size=766 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/reflection/FieldNameAndValue.java` | `uk.core/src/main/python/nts/arc/reflection/field_name_and_value.py` | ported | thin-complete size=865 java=92 |
| uk.core | `uk.core/src/main/java/nts/arc/reflection/FieldReflection.java` | `uk.core/src/main/python/nts/arc/reflection/field_reflection.py` | ported | size=1111 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/reflection/FieldsWorkerStream.java` | `uk.core/src/main/python/nts/arc/reflection/fields_worker_stream.py` | ported | size=546 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/reflection/MethodReflection.java` | `uk.core/src/main/python/nts/arc/reflection/method_reflection.py` | ported | size=478 defs=1 |
| uk.core | `uk.core/src/main/java/nts/arc/reflection/ReflectionUtil.java` | `uk.core/src/main/python/nts/arc/reflection/reflection_util.py` | ported | size=1831 defs=7 |
| uk.core | `uk.core/src/main/java/nts/arc/scoped/ArcScopedContextFilter.java` | `uk.core/src/main/python/nts/arc/scoped/arc_scoped_context_filter.py` | ported | size=2001 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/scoped/ArcScopedValues.java` | `uk.core/src/main/python/nts/arc/scoped/arc_scoped_values.py` | ported | size=5301 defs=15 |
| uk.core | `uk.core/src/main/java/nts/arc/scoped/ScopedContext.java` | `uk.core/src/main/python/nts/arc/scoped/scoped_context.py` | ported | size=1242 defs=8 |
| uk.core | `uk.core/src/main/java/nts/arc/scoped/request/ArcRequestContext.java` | `uk.core/src/main/python/nts/arc/scoped/request/arc_request_context.py` | ported | size=1089 defs=6 |
| uk.core | `uk.core/src/main/java/nts/arc/scoped/request/RequestContextProvider.java` | `uk.core/src/main/python/nts/arc/scoped/request/request_context_provider.py` | ported | size=1207 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/scoped/request/cdi/CdiRequestContext.java` | `uk.core/src/main/python/nts/arc/scoped/request/cdi/cdi_request_context.py` | ported | size=1489 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/scoped/session/ArcSessionContext.java` | `uk.core/src/main/python/nts/arc/scoped/session/arc_session_context.py` | ported | size=1005 defs=6 |
| uk.core | `uk.core/src/main/java/nts/arc/scoped/session/SessionContextProvider.java` | `uk.core/src/main/python/nts/arc/scoped/session/session_context_provider.py` | ported | size=1207 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/scoped/session/cdi/CdiSessionContext.java` | `uk.core/src/main/python/nts/arc/scoped/session/cdi/cdi_session_context.py` | ported | size=1655 defs=6 |
| uk.core | `uk.core/src/main/java/nts/arc/security/csrf/CsrfProtectionFilter.java` | `uk.core/src/main/python/nts/arc/security/csrf/csrf_protection_filter.py` | ported | size=2257 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/security/csrf/CsrfToken.java` | `uk.core/src/main/python/nts/arc/security/csrf/csrf_token.py` | ported | size=1954 defs=6 |
| uk.core | `uk.core/src/main/java/nts/arc/security/csrf/PathsToCheckCsrf.java` | `uk.core/src/main/python/nts/arc/security/csrf/paths_to_check_csrf.py` | ported | size=1132 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/security/csrf/internal/NoCheck.java` | `uk.core/src/main/python/nts/arc/security/csrf/internal/no_check.py` | ported | thin-complete size=410 java=491 |
| uk.core | `uk.core/src/main/java/nts/arc/serialize/ObjectSerializer.java` | `uk.core/src/main/python/nts/arc/serialize/object_serializer.py` | ported | size=913 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/serialize/json/JsonMapping.java` | `uk.core/src/main/python/nts/arc/serialize/json/json_mapping.py` | ported | size=2926 defs=7 |
| uk.core | `uk.core/src/main/java/nts/arc/spring/BeanLocator.java` | `uk.core/src/main/python/nts/arc/spring/bean_locator.py` | n/a-host | Spring Boot config; Django host replaces |
| uk.core | `uk.core/src/main/java/nts/arc/spring/boot/ArcQuartzHealthIndicator.java` | `uk.core/src/main/python/nts/arc/spring/boot/arc_quartz_health_indicator.py` | n/a-host | Spring Boot config; Django host replaces |
| uk.core | `uk.core/src/main/java/nts/arc/spring/boot/ArcWebFilterOrder.java` | `uk.core/src/main/python/nts/arc/spring/boot/arc_web_filter_order.py` | n/a-host | Spring Boot config; Django host replaces |
| uk.core | `uk.core/src/main/java/nts/arc/spring/boot/AsyncConfiguration.java` | `uk.core/src/main/python/nts/arc/spring/boot/async_configuration.py` | n/a-host | Spring Boot config; Django host replaces |
| uk.core | `uk.core/src/main/java/nts/arc/spring/boot/JacksonConfiguration.java` | `uk.core/src/main/python/nts/arc/spring/boot/jackson_configuration.py` | n/a-host | Spring Boot config; Django host replaces |
| uk.core | `uk.core/src/main/java/nts/arc/spring/boot/JobSchedulerConfiguration.java` | `uk.core/src/main/python/nts/arc/spring/boot/job_scheduler_configuration.py` | n/a-host | Spring Boot config; Django host replaces |
| uk.core | `uk.core/src/main/java/nts/arc/spring/boot/ObservabilityConfiguration.java` | `uk.core/src/main/python/nts/arc/spring/boot/observability_configuration.py` | n/a-host | Spring Boot config; Django host replaces |
| uk.core | `uk.core/src/main/java/nts/arc/spring/boot/PerformanceConfiguration.java` | `uk.core/src/main/python/nts/arc/spring/boot/performance_configuration.py` | n/a-host | Spring Boot config; Django host replaces |
| uk.core | `uk.core/src/main/java/nts/arc/spring/boot/QuartzConfiguration.java` | `uk.core/src/main/python/nts/arc/spring/boot/quartz_configuration.py` | n/a-host | Spring Boot config; Django host replaces |
| uk.core | `uk.core/src/main/java/nts/arc/spring/boot/SecurityConfiguration.java` | `uk.core/src/main/python/nts/arc/spring/boot/security_configuration.py` | n/a-host | Spring Boot config; Django host replaces |
| uk.core | `uk.core/src/main/java/nts/arc/spring/boot/WebConfiguration.java` | `uk.core/src/main/python/nts/arc/spring/boot/web_configuration.py` | n/a-host | Spring Boot config; Django host replaces |
| uk.core | `uk.core/src/main/java/nts/arc/spring/boot/properties/ArcProperties.java` | `uk.core/src/main/python/nts/arc/spring/boot/properties/arc_properties.py` | n/a-host | Spring Boot config; Django host replaces |
| uk.core | `uk.core/src/main/java/nts/arc/system/ArcRuntimeSettings.java` | `uk.core/src/main/python/nts/arc/system/arc_runtime_settings.py` | ported | size=2320 defs=8 |
| uk.core | `uk.core/src/main/java/nts/arc/system/ResponseTimeLogEnabledCondition.java` | `uk.core/src/main/python/nts/arc/system/response_time_log_enabled_condition.py` | ported | size=598 defs=1 |
| uk.core | `uk.core/src/main/java/nts/arc/system/ServerEnvironment.java` | `uk.core/src/main/python/nts/arc/system/server_environment.py` | ported | thin-complete size=550 java=330 |
| uk.core | `uk.core/src/main/java/nts/arc/task/AsyncTask.java` | `uk.core/src/main/python/nts/arc/task/async_task.py` | ported | size=2734 defs=12 |
| uk.core | `uk.core/src/main/java/nts/arc/task/AsyncTaskError.java` | `uk.core/src/main/python/nts/arc/task/async_task_error.py` | ported | size=3280 defs=7 |
| uk.core | `uk.core/src/main/java/nts/arc/task/AsyncTaskErrorType.java` | `uk.core/src/main/python/nts/arc/task/async_task_error_type.py` | ported | thin-complete size=342 java=288 |
| uk.core | `uk.core/src/main/java/nts/arc/task/AsyncTaskInfo.java` | `uk.core/src/main/python/nts/arc/task/async_task_info.py` | ported | size=4509 defs=24 |
| uk.core | `uk.core/src/main/java/nts/arc/task/AsyncTaskInfoRepository.java` | `uk.core/src/main/python/nts/arc/task/async_task_info_repository.py` | ported | size=1099 defs=10 |
| uk.core | `uk.core/src/main/java/nts/arc/task/AsyncTaskInfoRepositoryImpl.java` | `uk.core/src/main/python/nts/arc/task/async_task_info_repository_impl.py` | ported | size=6063 defs=17 |
| uk.core | `uk.core/src/main/java/nts/arc/task/AsyncTaskInfoService.java` | `uk.core/src/main/python/nts/arc/task/async_task_info_service.py` | ported | size=728 defs=6 |
| uk.core | `uk.core/src/main/java/nts/arc/task/AsyncTaskService.java` | `uk.core/src/main/python/nts/arc/task/async_task_service.py` | ported | thin-complete size=413 java=194 |
| uk.core | `uk.core/src/main/java/nts/arc/task/AsyncTaskStatus.java` | `uk.core/src/main/python/nts/arc/task/async_task_status.py` | ported | size=1680 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/task/FileStorageImpl.java` | `uk.core/src/main/python/nts/arc/task/file_storage_impl.py` | ported | size=1419 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/task/concurrent/BoundedVirtualExecutor.java` | `uk.core/src/main/python/nts/arc/task/concurrent/bounded_virtual_executor.py` | ported | size=2225 defs=12 |
| uk.core | `uk.core/src/main/java/nts/arc/task/concurrent/BoundedVirtualExecutorService.java` | `uk.core/src/main/python/nts/arc/task/concurrent/bounded_virtual_executor_service.py` | ported | size=2008 defs=13 |
| uk.core | `uk.core/src/main/java/nts/arc/task/concurrent/ManagedExecutors.java` | `uk.core/src/main/python/nts/arc/task/concurrent/managed_executors.py` | ported | size=2216 defs=8 |
| uk.core | `uk.core/src/main/java/nts/arc/task/concurrent/ManagedTask.java` | `uk.core/src/main/python/nts/arc/task/concurrent/managed_task.py` | ported | thin-complete size=270 java=141 |
| uk.core | `uk.core/src/main/java/nts/arc/task/concurrent/ManagedTaskListener.java` | `uk.core/src/main/python/nts/arc/task/concurrent/managed_task_listener.py` | ported | thin-complete size=807 java=430 |
| uk.core | `uk.core/src/main/java/nts/arc/task/data/AsyncTaskData.java` | `uk.core/src/main/python/nts/arc/task/data/async_task_data.py` | ported | size=608 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/task/data/EventType.java` | `uk.core/src/main/python/nts/arc/task/data/event_type.py` | ported | thin-complete size=176 java=73 |
| uk.core | `uk.core/src/main/java/nts/arc/task/data/TaskDataChangedEvent.java` | `uk.core/src/main/python/nts/arc/task/data/task_data_changed_event.py` | ported | thin-complete size=490 java=211 |
| uk.core | `uk.core/src/main/java/nts/arc/task/data/TaskDataObserver.java` | `uk.core/src/main/python/nts/arc/task/data/task_data_observer.py` | ported | size=1343 defs=6 |
| uk.core | `uk.core/src/main/java/nts/arc/task/data/TaskDataSetter.java` | `uk.core/src/main/python/nts/arc/task/data/task_data_setter.py` | ported | size=1168 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/task/entity/CisdtAsyncTask.java` | `uk.core/src/main/python/nts/arc/task/entity/cisdt_async_task.py` | ported | size=1961 defs=12 |
| uk.core | `uk.core/src/main/java/nts/arc/task/entity/CisdtAsyncTaskAbort.java` | `uk.core/src/main/python/nts/arc/task/entity/cisdt_async_task_abort.py` | ported | size=1608 defs=8 |
| uk.core | `uk.core/src/main/java/nts/arc/task/entity/CisdtAsyncTaskData.java` | `uk.core/src/main/python/nts/arc/task/entity/cisdt_async_task_data.py` | ported | size=1068 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/task/entity/CisdtAsyncTaskDataId.java` | `uk.core/src/main/python/nts/arc/task/entity/cisdt_async_task_data_id.py` | ported | size=702 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/task/internal/DefaultAsyncTaskInfoService.java` | `uk.core/src/main/python/nts/arc/task/internal/default_async_task_info_service.py` | ported | size=2473 defs=9 |
| uk.core | `uk.core/src/main/java/nts/arc/task/internal/DefaultAsyncTaskListener.java` | `uk.core/src/main/python/nts/arc/task/internal/default_async_task_listener.py` | ported | size=1307 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/task/internal/DefaultAsyncTaskService.java` | `uk.core/src/main/python/nts/arc/task/internal/default_async_task_service.py` | ported | size=1473 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/task/parallel/ManagedParallelWithContext.java` | `uk.core/src/main/python/nts/arc/task/parallel/managed_parallel_with_context.py` | ported | size=4199 defs=20 |
| uk.core | `uk.core/src/main/java/nts/arc/task/parallel/internal/DefaultManagedParallelWithContext.java` | `uk.core/src/main/python/nts/arc/task/parallel/internal/default_managed_parallel_with_context.py` | ported | size=4367 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/task/parallel/internal/ParallelConcurrency.java` | `uk.core/src/main/python/nts/arc/task/parallel/internal/parallel_concurrency.py` | ported | size=1100 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/task/parallel/internal/ParallelWithManagedThread.java` | `uk.core/src/main/python/nts/arc/task/parallel/internal/parallel_with_managed_thread.py` | ported | size=2251 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/task/schedule/JobScheduleOptions.java` | `uk.core/src/main/python/nts/arc/task/schedule/job_schedule_options.py` | ported | size=1107 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/task/schedule/JobScheduler.java` | `uk.core/src/main/python/nts/arc/task/schedule/job_scheduler.py` | ported | size=1060 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/task/schedule/QuartzTimes.java` | `uk.core/src/main/python/nts/arc/task/schedule/quartz_times.py` | ported | size=1970 defs=7 |
| uk.core | `uk.core/src/main/java/nts/arc/task/schedule/SchedulingMethod.java` | `uk.core/src/main/python/nts/arc/task/schedule/scheduling_method.py` | ported | size=252 defs=1 |
| uk.core | `uk.core/src/main/java/nts/arc/task/schedule/cron/CronExpressionBuilder.java` | `uk.core/src/main/python/nts/arc/task/schedule/cron/cron_expression_builder.py` | ported | size=1149 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/task/schedule/cron/CronSchedule.java` | `uk.core/src/main/python/nts/arc/task/schedule/cron/cron_schedule.py` | ported | size=438 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/task/schedule/internal/DefaultJobScheduler.java` | `uk.core/src/main/python/nts/arc/task/schedule/internal/default_job_scheduler.py` | ported | size=4285 defs=11 |
| uk.core | `uk.core/src/main/java/nts/arc/task/schedule/internal/QuartzSchedulerRepository.java` | `uk.core/src/main/python/nts/arc/task/schedule/internal/quartz_scheduler_repository.py` | ported | size=2365 defs=8 |
| uk.core | `uk.core/src/main/java/nts/arc/task/schedule/internal/config/SpringQuartzJobFactory.java` | `uk.core/src/main/python/nts/arc/task/schedule/internal/config/spring_quartz_job_factory.py` | ported | size=1992 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/task/schedule/job/JobKeySpec.java` | `uk.core/src/main/python/nts/arc/task/schedule/job/job_key_spec.py` | ported | size=2312 defs=12 |
| uk.core | `uk.core/src/main/java/nts/arc/task/schedule/job/ScheduledJob.java` | `uk.core/src/main/python/nts/arc/task/schedule/job/scheduled_job.py` | ported | size=227 defs=1 |
| uk.core | `uk.core/src/main/java/nts/arc/task/schedule/job/ScheduledJobExecutionContext.java` | `uk.core/src/main/python/nts/arc/task/schedule/job/scheduled_job_execution_context.py` | ported | size=654 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/task/schedule/job/TriggerKeySpec.java` | `uk.core/src/main/python/nts/arc/task/schedule/job/trigger_key_spec.py` | ported | size=360 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/task/schedule/job/jobdata/JobDataMapSpec.java` | `uk.core/src/main/python/nts/arc/task/schedule/job/jobdata/job_data_map_spec.py` | ported | size=4182 defs=22 |
| uk.core | `uk.core/src/main/java/nts/arc/task/schedule/job/jobdata/ScheduledJobUserData.java` | `uk.core/src/main/python/nts/arc/task/schedule/job/jobdata/scheduled_job_user_data.py` | ported | thin-complete size=917 java=469 |
| uk.core | `uk.core/src/main/java/nts/arc/task/schedule/produce/JobSchedulerSwitch.java` | `uk.core/src/main/python/nts/arc/task/schedule/produce/job_scheduler_switch.py` | ported | thin-complete size=222 java=149 |
| uk.core | `uk.core/src/main/java/nts/arc/task/schedule/produce/ProducedJobScheduler.java` | `uk.core/src/main/python/nts/arc/task/schedule/produce/produced_job_scheduler.py` | ported | thin-complete size=381 java=329 |
| uk.core | `uk.core/src/main/java/nts/arc/task/tran/AtomTask.java` | `uk.core/src/main/python/nts/arc/task/tran/atom_task.py` | ported | size=1007 defs=9 |
| uk.core | `uk.core/src/main/java/nts/arc/task/tran/DeadLock.java` | `uk.core/src/main/python/nts/arc/task/tran/dead_lock.py` | ported | size=3129 defs=12 |
| uk.core | `uk.core/src/main/java/nts/arc/task/tran/DefaultTransactionService.java` | `uk.core/src/main/python/nts/arc/task/tran/default_transaction_service.py` | ported | size=983 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/task/tran/InternalTransactionProcess.java` | `uk.core/src/main/python/nts/arc/task/tran/internal_transaction_process.py` | ported | thin-complete size=533 java=484 |
| uk.core | `uk.core/src/main/java/nts/arc/task/tran/TransactionService.java` | `uk.core/src/main/python/nts/arc/task/tran/transaction_service.py` | ported | thin-complete size=740 java=420 |
| uk.core | `uk.core/src/main/java/nts/arc/task/webapi/AsyncTaskInfoWebService.java` | `uk.core/src/main/python/nts/arc/task/webapi/async_task_info_web_service.py` | ported | size=1444 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/text/IdentifierUtil.java` | `uk.core/src/main/python/nts/arc/text/identifier_util.py` | ported | thin-complete size=309 java=213 |
| uk.core | `uk.core/src/main/java/nts/arc/text/KatakanaConverter.java` | `uk.core/src/main/python/nts/arc/text/katakana_converter.py` | ported | size=4100 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/text/RegexUtil.java` | `uk.core/src/main/python/nts/arc/text/regex_util.py` | ported | size=987 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/text/StringLength.java` | `uk.core/src/main/python/nts/arc/text/string_length.py` | ported | size=1763 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/text/StringUtil.java` | `uk.core/src/main/python/nts/arc/text/string_util.py` | ported | size=1531 defs=7 |
| uk.core | `uk.core/src/main/java/nts/arc/time/DateTimeConstraints.java` | `uk.core/src/main/python/nts/arc/time/date_time_constraints.py` | ported | size=1482 defs=6 |
| uk.core | `uk.core/src/main/java/nts/arc/time/DateTimeUtil.java` | `uk.core/src/main/python/nts/arc/time/date_time_util.py` | ported | thin-complete size=560 java=239 |
| uk.core | `uk.core/src/main/java/nts/arc/time/GeneralDate.java` | `uk.core/src/main/python/nts/arc/time/general_date.py` | ported | size=9242 defs=62 |
| uk.core | `uk.core/src/main/java/nts/arc/time/GeneralDateTime.java` | `uk.core/src/main/python/nts/arc/time/general_date_time.py` | ported | size=4845 defs=30 |
| uk.core | `uk.core/src/main/java/nts/arc/time/GeneralDateTimeWire.java` | `uk.core/src/main/python/nts/arc/time/general_date_time_wire.py` | ported | size=1018 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/time/GeneralDateWire.java` | `uk.core/src/main/python/nts/arc/time/general_date_wire.py` | ported | size=1200 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/time/YearMonth.java` | `uk.core/src/main/python/nts/arc/time/year_month.py` | ported | size=3153 defs=19 |
| uk.core | `uk.core/src/main/java/nts/arc/time/YearMonthDayHolder.java` | `uk.core/src/main/python/nts/arc/time/year_month_day_holder.py` | ported | size=291 defs=1 |
| uk.core | `uk.core/src/main/java/nts/arc/time/YearMonthDayTimeHolder.java` | `uk.core/src/main/python/nts/arc/time/year_month_day_time_holder.py` | ported | thin-complete size=376 java=179 |
| uk.core | `uk.core/src/main/java/nts/arc/time/YearMonthHolder.java` | `uk.core/src/main/python/nts/arc/time/year_month_holder.py` | ported | thin-complete size=205 java=248 |
| uk.core | `uk.core/src/main/java/nts/arc/time/calendar/DateInMonth.java` | `uk.core/src/main/python/nts/arc/time/calendar/date_in_month.py` | ported | size=1926 defs=8 |
| uk.core | `uk.core/src/main/java/nts/arc/time/calendar/DayOfWeek.java` | `uk.core/src/main/python/nts/arc/time/calendar/day_of_week.py` | ported | size=641 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/time/calendar/Year.java` | `uk.core/src/main/python/nts/arc/time/calendar/year.py` | ported | size=629 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/time/calendar/period/DatePeriod.java` | `uk.core/src/main/python/nts/arc/time/calendar/period/date_period.py` | ported | size=730 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/time/calendar/period/GeneralPeriod.java` | `uk.core/src/main/python/nts/arc/time/calendar/period/general_period.py` | ported | size=1479 defs=9 |
| uk.core | `uk.core/src/main/java/nts/arc/time/calendar/seek/DateSeek.java` | `uk.core/src/main/python/nts/arc/time/calendar/seek/date_seek.py` | ported | thin-complete size=348 java=313 |
| uk.core | `uk.core/src/main/java/nts/arc/time/calendar/seek/SeekByDayOfWeek.java` | `uk.core/src/main/python/nts/arc/time/calendar/seek/seek_by_day_of_week.py` | ported | size=1217 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/time/calendar/seek/SeekDirection.java` | `uk.core/src/main/python/nts/arc/time/calendar/seek/seek_direction.py` | ported | thin-complete size=188 java=91 |
| uk.core | `uk.core/src/main/java/nts/arc/time/clock/ClockHourMinute.java` | `uk.core/src/main/python/nts/arc/time/clock/clock_hour_minute.py` | ported | size=670 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/time/clock/ClockHourMinuteSecond.java` | `uk.core/src/main/python/nts/arc/time/clock/clock_hour_minute_second.py` | ported | size=786 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/time/japanese/JapaneseDate.java` | `uk.core/src/main/python/nts/arc/time/japanese/japanese_date.py` | ported | size=683 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/time/japanese/JapaneseEraName.java` | `uk.core/src/main/python/nts/arc/time/japanese/japanese_era_name.py` | ported | size=360 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/time/japanese/JapaneseEras.java` | `uk.core/src/main/python/nts/arc/time/japanese/japanese_eras.py` | ported | size=799 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/time/minutesbased/MinutesBasedTimeParser.java` | `uk.core/src/main/python/nts/arc/time/minutesbased/minutes_based_time_parser.py` | ported | size=965 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/time/secondsbased/SecondsBasedTimeParser.java` | `uk.core/src/main/python/nts/arc/time/secondsbased/seconds_based_time_parser.py` | ported | size=1294 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/util/Nullable.java` | `uk.core/src/main/python/nts/arc/util/nullable.py` | ported | size=1099 defs=7 |
| uk.core | `uk.core/src/main/java/nts/arc/util/Range.java` | `uk.core/src/main/python/nts/arc/util/range.py` | ported | re-export → uk.core/src/main/python/nts/arc/util/range_type.py |
| uk.core | `uk.core/src/main/java/nts/arc/util/range/ComparableRange.java` | `uk.core/src/main/python/nts/arc/util/range/comparable_range.py` | ported | size=1397 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/util/range/RangeDuplication.java` | `uk.core/src/main/python/nts/arc/util/range/range_duplication.py` | ported | size=1579 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/util/value/DiscreteValue.java` | `uk.core/src/main/python/nts/arc/util/value/discrete_value.py` | ported | size=1274 defs=7 |
| uk.core | `uk.core/src/main/java/nts/arc/util/value/MutableValue.java` | `uk.core/src/main/python/nts/arc/util/value/mutable_value.py` | ported | size=773 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/validate/ArcAnnotationAttributes.java` | `uk.core/src/main/python/nts/arc/validate/arc_annotation_attributes.py` | ported | size=650 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/validate/CompositeObjectValidationService.java` | `uk.core/src/main/python/nts/arc/validate/composite_object_validation_service.py` | ported | size=1563 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/validate/ConstraintAnnotationLookup.java` | `uk.core/src/main/python/nts/arc/validate/constraint_annotation_lookup.py` | ported | size=1195 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/validate/ConstraintWebService.java` | `uk.core/src/main/python/nts/arc/validate/constraint_web_service.py` | ported | size=854 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/validate/MsgIdResolver.java` | `uk.core/src/main/python/nts/arc/validate/msg_id_resolver.py` | ported | size=719 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/validate/PrimitiveValueClassLocator.java` | `uk.core/src/main/python/nts/arc/validate/primitive_value_class_locator.py` | ported | thin-complete size=359 java=277 |
| uk.core | `uk.core/src/main/java/nts/arc/validate/PrimitiveValueClassRegistry.java` | `uk.core/src/main/python/nts/arc/validate/primitive_value_class_registry.py` | ported | size=2425 defs=6 |
| uk.core | `uk.core/src/main/java/nts/arc/validate/PrimitiveValueConstraintDto.java` | `uk.core/src/main/python/nts/arc/validate/primitive_value_constraint_dto.py` | ported | size=1388 defs=10 |
| uk.core | `uk.core/src/main/java/nts/arc/validate/PrimitiveValueConstraintMapper.java` | `uk.core/src/main/python/nts/arc/validate/primitive_value_constraint_mapper.py` | ported | size=1782 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/validate/PrimitiveValueConstraintResolver.java` | `uk.core/src/main/python/nts/arc/validate/primitive_value_constraint_resolver.py` | ported | size=1367 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/validate/PrimitiveValueConstraintService.java` | `uk.core/src/main/python/nts/arc/validate/primitive_value_constraint_service.py` | ported | size=1267 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/validate/PrimitiveValueFqcn.java` | `uk.core/src/main/python/nts/arc/validate/primitive_value_fqcn.py` | ported | size=744 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/validate/PrimitiveValueValidationService.java` | `uk.core/src/main/python/nts/arc/validate/primitive_value_validation_service.py` | ported | size=732 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/validate/Validatable.java` | `uk.core/src/main/python/nts/arc/validate/validatable.py` | ported | thin-complete size=214 java=82 |
| uk.core | `uk.core/src/main/java/nts/arc/validate/ValidationFieldCache.java` | `uk.core/src/main/python/nts/arc/validate/validation_field_cache.py` | ported | size=877 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/web/URLEncode.java` | `uk.core/src/main/python/nts/arc/web/url_encode.py` | ported | thin-complete size=223 java=273 |
| uk.core | `uk.core/src/main/java/nts/arc/web/app/ResolvedWebAppRequest.java` | `uk.core/src/main/python/nts/arc/web/app/resolved_web_app_request.py` | ported | size=1730 defs=9 |
| uk.core | `uk.core/src/main/java/nts/arc/web/app/WebAppContext.java` | `uk.core/src/main/python/nts/arc/web/app/web_app_context.py` | ported | size=1274 defs=6 |
| uk.core | `uk.core/src/main/java/nts/arc/web/app/WebAppId.java` | `uk.core/src/main/python/nts/arc/web/app/web_app_id.py` | ported | thin-complete size=699 java=137 |
| uk.core | `uk.core/src/main/java/nts/arc/web/app/WebAppPathRequestWrapper.java` | `uk.core/src/main/python/nts/arc/web/app/web_app_path_request_wrapper.py` | ported | size=1081 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/web/app/WebAppRequestParser.java` | `uk.core/src/main/python/nts/arc/web/app/web_app_request_parser.py` | ported | size=3825 defs=6 |
| uk.core | `uk.core/src/main/java/nts/arc/web/app/WebAppRouteType.java` | `uk.core/src/main/python/nts/arc/web/app/web_app_route_type.py` | ported | thin-complete size=177 java=79 |
| uk.core | `uk.core/src/main/java/nts/arc/web/app/WebAppRoutingFilter.java` | `uk.core/src/main/python/nts/arc/web/app/web_app_routing_filter.py` | ported | size=3675 defs=7 |
| uk.core | `uk.core/src/main/java/nts/arc/web/app/WebAppViewPathResolver.java` | `uk.core/src/main/python/nts/arc/web/app/web_app_view_path_resolver.py` | ported | size=2071 defs=7 |
| uk.core | `uk.core/src/main/java/nts/arc/web/app/WebApps.java` | `uk.core/src/main/python/nts/arc/web/app/web_apps.py` | ported | size=1559 defs=5 |
| uk.core | `uk.core/src/main/java/nts/arc/web/communicate/DefaultWebHttpClient.java` | `uk.core/src/main/python/nts/arc/web/communicate/default_web_http_client.py` | ported | size=3581 defs=7 |
| uk.core | `uk.core/src/main/java/nts/arc/web/communicate/EntityFormat.java` | `uk.core/src/main/python/nts/arc/web/communicate/entity_format.py` | ported | thin-complete size=156 java=74 |
| uk.core | `uk.core/src/main/java/nts/arc/web/communicate/HttpMethod.java` | `uk.core/src/main/python/nts/arc/web/communicate/http_method.py` | ported | thin-complete size=253 java=125 |
| uk.core | `uk.core/src/main/java/nts/arc/web/communicate/HttpStatusCode.java` | `uk.core/src/main/python/nts/arc/web/communicate/http_status_code.py` | ported | size=850 defs=3 |
| uk.core | `uk.core/src/main/java/nts/arc/web/communicate/SessionCookieStore.java` | `uk.core/src/main/python/nts/arc/web/communicate/session_cookie_store.py` | ported | size=1121 defs=9 |
| uk.core | `uk.core/src/main/java/nts/arc/web/communicate/WebHttpClient.java` | `uk.core/src/main/python/nts/arc/web/communicate/web_http_client.py` | ported | size=1523 defs=6 |
| uk.core | `uk.core/src/main/java/nts/arc/web/communicate/async/AsyncTypedCommunication.java` | `uk.core/src/main/python/nts/arc/web/communicate/async/async_typed_communication.py` | ported | size=1775 defs=6 |
| uk.core | `uk.core/src/main/java/nts/arc/web/communicate/async/AsyncWebHttpClient.java` | `uk.core/src/main/python/nts/arc/web/communicate/async/async_web_http_client.py` | ported | size=990 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/web/communicate/typedapi/DefaultTypedCommunication.java` | `uk.core/src/main/python/nts/arc/web/communicate/typedapi/default_typed_communication.py` | ported | size=4172 defs=8 |
| uk.core | `uk.core/src/main/java/nts/arc/web/communicate/typedapi/EntityDefine.java` | `uk.core/src/main/python/nts/arc/web/communicate/typedapi/entity_define.py` | ported | size=3363 defs=11 |
| uk.core | `uk.core/src/main/java/nts/arc/web/communicate/typedapi/FailureCause.java` | `uk.core/src/main/python/nts/arc/web/communicate/typedapi/failure_cause.py` | ported | size=1927 defs=8 |
| uk.core | `uk.core/src/main/java/nts/arc/web/communicate/typedapi/MessageDefine.java` | `uk.core/src/main/python/nts/arc/web/communicate/typedapi/message_define.py` | ported | thin-complete size=663 java=428 |
| uk.core | `uk.core/src/main/java/nts/arc/web/communicate/typedapi/RequestDefine.java` | `uk.core/src/main/python/nts/arc/web/communicate/typedapi/request_define.py` | ported | size=2186 defs=9 |
| uk.core | `uk.core/src/main/java/nts/arc/web/communicate/typedapi/ResponseDefine.java` | `uk.core/src/main/python/nts/arc/web/communicate/typedapi/response_define.py` | ported | size=1379 defs=7 |
| uk.core | `uk.core/src/main/java/nts/arc/web/communicate/typedapi/TypedCommunication.java` | `uk.core/src/main/python/nts/arc/web/communicate/typedapi/typed_communication.py` | ported | thin-complete size=935 java=473 |
| uk.core | `uk.core/src/main/java/nts/arc/web/communicate/typedapi/TypedWebAPI.java` | `uk.core/src/main/python/nts/arc/web/communicate/typedapi/typed_web_api.py` | ported | size=902 defs=2 |
| uk.core | `uk.core/src/main/java/nts/arc/web/dev/DevGatewayRedirectFilter.java` | `uk.core/src/main/python/nts/arc/web/dev/dev_gateway_redirect_filter.py` | ported | size=3580 defs=8 |
| uk.core | `uk.core/src/main/java/nts/arc/web/session/HttpSubSession.java` | `uk.core/src/main/python/nts/arc/web/session/http_sub_session.py` | ported | size=593 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/web/session/HttpSubSessionContainer.java` | `uk.core/src/main/python/nts/arc/web/session/http_sub_session_container.py` | ported | size=926 defs=4 |
| uk.core | `uk.core/src/main/java/nts/arc/web/session/HttpSubSessionFilter.java` | `uk.core/src/main/python/nts/arc/web/session/http_sub_session_filter.py` | ported | size=3287 defs=6 |
| uk.core | `uk.core/src/main/java/nts/arc/web/session/HttpSubSessionValues.java` | `uk.core/src/main/python/nts/arc/web/session/http_sub_session_values.py` | ported | size=486 defs=4 |
| uk.core | `uk.core/src/main/java/nts/uk/shr/integration/WebAppBridge.java` | `uk.core/src/main/python/nts/uk/shr/integration/web_app_bridge.py` | ported | thin-complete size=752 java=416 |
| uk.core | `uk.core/src/main/java/nts/uk/shr/repo/RepoArtifacts.java` | `uk.core/src/main/python/nts/uk/shr/repo/repo_artifacts.py` | ported | size=1308 defs=8 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.ac/src/main/java/ffr/ac/FfrAcMarker.java` | `uk.fn/fn.ctx/ffr/ffr.ac/src/main/python/ffr/ac/ffr_ac_marker.py` | n/a-marker | empty Java marker; no Python package marker required |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.app/src/main/java/ffr/app/cashflow/CashFlowActualService.java` | `uk.fn/fn.ctx/ffr/ffr.app/src/main/python/ffr/app/cashflow/cash_flow_actual_service.py` | ported | size=2335 defs=7 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.app/src/main/java/ffr/app/cashflow/CashFlowForecastSeriesService.java` | `uk.fn/fn.ctx/ffr/ffr.app/src/main/python/ffr/app/cashflow/cash_flow_forecast_series_service.py` | ported | size=3888 defs=5 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.app/src/main/java/ffr/app/cashflow/CashFlowForecastService.java` | `uk.fn/fn.ctx/ffr/ffr.app/src/main/python/ffr/app/cashflow/cash_flow_forecast_service.py` | ported | size=2354 defs=7 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.app/src/main/java/ffr/app/cashflow/CashFlowSettingService.java` | `uk.fn/fn.ctx/ffr/ffr.app/src/main/python/ffr/app/cashflow/cash_flow_setting_service.py` | ported | size=3022 defs=10 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.app/src/main/java/ffr/app/find/order/OrderFinder.java` | `uk.fn/fn.ctx/ffr/ffr.app/src/main/python/ffr/app/find/order/order_finder.py` | ported | size=1042 defs=3 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/cashflow/CashFlowActual.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/cashflow/cash_flow_actual.py` | ported | size=1775 defs=8 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/cashflow/CashFlowActualRepository.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/cashflow/cash_flow_actual_repository.py` | ported | thin-complete size=504 java=323 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/cashflow/CashFlowAmount.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/cashflow/cash_flow_amount.py` | ported | size=1299 defs=8 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/cashflow/CashFlowForecast.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/cashflow/cash_flow_forecast.py` | ported | size=1493 defs=6 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/cashflow/CashFlowForecastRepository.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/cashflow/cash_flow_forecast_repository.py` | ported | thin-complete size=631 java=351 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/cashflow/CashFlowPeriod.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/cashflow/cash_flow_period.py` | ported | size=874 defs=7 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/cashflow/CashFlowSetting.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/cashflow/cash_flow_setting.py` | ported | size=2173 defs=7 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/cashflow/CashFlowSettingRepository.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/cashflow/cash_flow_setting_repository.py` | ported | thin-complete size=411 java=192 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/cashflow/CashFlowVarianceValue.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/cashflow/cash_flow_variance_value.py` | ported | size=896 defs=5 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/cashflow/ForecastMode.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/cashflow/forecast_mode.py` | ported | thin-complete size=193 java=94 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/cashflow/OpportunityCostRate.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/cashflow/opportunity_cost_rate.py` | ported | size=874 defs=5 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/cashflow/series/CashFlowCategory.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/cashflow/series/cash_flow_category.py` | ported | size=682 defs=1 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/cashflow/series/CashFlowDirection.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/cashflow/series/cash_flow_direction.py` | ported | thin-complete size=197 java=103 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/cashflow/series/CashFlowForecastSeries.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/cashflow/series/cash_flow_forecast_series.py` | ported | size=4001 defs=8 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/cashflow/series/CashFlowForecastSeriesRepository.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/cashflow/series/cash_flow_forecast_series_repository.py` | ported | size=679 defs=1 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/cashflow/series/CashFlowPeriodKey.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/cashflow/series/cash_flow_period_key.py` | ported | size=2986 defs=12 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/cashflow/series/CashFlowSeriesEntry.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/cashflow/series/cash_flow_series_entry.py` | ported | size=737 defs=1 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/cashflow/series/CashFlowSeriesGranularity.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/cashflow/series/cash_flow_series_granularity.py` | ported | thin-complete size=247 java=201 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/cashflow/series/Quarter.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/cashflow/series/quarter.py` | ported | size=2065 defs=15 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/order/FinancialOrder.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/order/financial_order.py` | ported | size=1029 defs=5 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/order/OrderId.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/order/order_id.py` | ported | thin-complete size=667 java=219 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/order/OrderRepository.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/order/order_repository.py` | ported | thin-complete size=520 java=188 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/java/ffr/dom/order/OrderStatus.java` | `uk.fn/fn.ctx/ffr/ffr.dom/src/main/python/ffr/dom/order/order_status.py` | ported | thin-complete size=291 java=102 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.infra/src/main/java/ffr/infra/repository/cashflow/FakeCashFlowActualRepository.java` | `uk.fn/fn.ctx/ffr/ffr.infra/src/main/python/ffr/infra/repository/cashflow/fake_cash_flow_actual_repository.py` | ported | size=1682 defs=5 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.infra/src/main/java/ffr/infra/repository/cashflow/FakeCashFlowForecastRepository.java` | `uk.fn/fn.ctx/ffr/ffr.infra/src/main/python/ffr/infra/repository/cashflow/fake_cash_flow_forecast_repository.py` | ported | size=1963 defs=5 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.infra/src/main/java/ffr/infra/repository/cashflow/FakeCashFlowForecastSeriesRepository.java` | `uk.fn/fn.ctx/ffr/ffr.infra/src/main/python/ffr/infra/repository/cashflow/fake_cash_flow_forecast_series_repository.py` | ported | size=3564 defs=3 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.infra/src/main/java/ffr/infra/repository/cashflow/InMemoryCashFlowSettingRepository.java` | `uk.fn/fn.ctx/ffr/ffr.infra/src/main/python/ffr/infra/repository/cashflow/in_memory_cash_flow_setting_repository.py` | ported | size=884 defs=4 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.infra/src/main/java/ffr/infra/repository/order/InMemoryOrderRepository.java` | `uk.fn/fn.ctx/ffr/ffr.infra/src/main/python/ffr/infra/repository/order/in_memory_order_repository.py` | ported | size=1150 defs=3 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.pub/src/main/java/ffr/pub/FfrPubMarker.java` | `uk.fn/fn.ctx/ffr/ffr.pub/src/main/python/ffr/pub/ffr_pub_marker.py` | n/a-marker | empty Java marker; no Python package marker required |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.pubimp/src/main/java/ffr/pubimp/FfrPubImpMarker.java` | `uk.fn/fn.ctx/ffr/ffr.pubimp/src/main/python/ffr/pubimp/ffr_pub_imp_marker.py` | n/a-marker | empty Java marker; no Python package marker required |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.ws/src/main/java/ffr/ws/cashflow/CashFlowWebService.java` | `uk.fn/fn.ctx/ffr/ffr.ws/src/main/python/ffr/ws/cashflow/cashflow_web_service.py` | ported | colocated: uk.fn/fn.ctx/ffr/ffr.ws/src/main/python/ffr/ws/cashflow/cashflow_web_service.py; size=5915 defs=16 |
| fn.ctx | `uk.fn/fn.ctx/ffr/ffr.ws/src/main/java/ffr/ws/order/OrderWebService.java` | `uk.fn/fn.ctx/ffr/ffr.ws/src/main/python/ffr/ws/order/order_web_service.py` | ported | size=1258 defs=5 |
| fn.ctx | `uk.fn/fn.ctx/func/func.app/src/main/java/func/app/FuncAppMarker.java` | `uk.fn/fn.ctx/func/func.app/src/main/python/func/app/func_app_marker.py` | n/a-marker | empty Java marker; no Python package marker required |
| fn.ctx | `uk.fn/fn.ctx/func/func.app/src/main/java/func/app/formula/CapitalStructureScenarioDto.java` | `uk.fn/fn.ctx/func/func.app/src/main/python/func/app/formula/capital_structure_scenario_dto.py` | ported | size=5738 defs=5 |
| fn.ctx | `uk.fn/fn.ctx/func/func.app/src/main/java/func/app/formula/FinanceScenarioDto.java` | `uk.fn/fn.ctx/func/func.app/src/main/python/func/app/formula/finance_scenario_dto.py` | ported | size=5367 defs=5 |
| fn.ctx | `uk.fn/fn.ctx/func/func.app/src/main/java/func/app/formula/FormulaCalculationAppService.java` | `uk.fn/fn.ctx/func/func.app/src/main/python/func/app/formula/formula_calculation_app_service.py` | ported | size=16028 defs=41 |
| fn.ctx | `uk.fn/fn.ctx/func/func.app/src/main/java/func/app/formula/FormulaEvaluateDto.java` | `uk.fn/fn.ctx/func/func.app/src/main/python/func/app/formula/formula_evaluate_dto.py` | ported | size=4873 defs=9 |
| fn.ctx | `uk.fn/fn.ctx/func/func.app/src/main/java/func/app/formula/FormulaPathDto.java` | `uk.fn/fn.ctx/func/func.app/src/main/python/func/app/formula/formula_path_dto.py` | ported | size=6790 defs=10 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/FinanceMath.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/finance_math.py` | ported | size=8056 defs=31 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/FormulaCatalog.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/formula_catalog.py` | ported | size=2821 defs=3 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/FormulaConvention.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/formula_convention.py` | ported | size=1050 defs=0 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/FormulaErrors.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/formula_errors.py` | ported | size=9642 defs=47 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/FormulaGoldenBenchmarks.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/formula_golden_benchmarks.py` | ported | size=16973 defs=4 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/FormulaModule.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/formula_module.py` | ported | size=5545 defs=1 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/LinearAlgebra.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/linear_algebra.py` | ported | size=4409 defs=14 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/TextbookSource.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/textbook_source.py` | ported | size=357 defs=0 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/academic/AcademicFinanceFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/academic/academic_finance_formulas.py` | ported | size=15208 defs=31 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/banking/BankingMetricsFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/banking/banking_metrics_formulas.py` | ported | size=3822 defs=12 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/bond/BondValuationFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/bond/bond_valuation_formulas.py` | ported | size=6907 defs=16 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/budgeting/CapitalBudgetingFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/budgeting/capital_budgeting_formulas.py` | ported | size=6229 defs=11 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/capital/CostOfCapitalFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/capital/cost_of_capital_formulas.py` | ported | size=3029 defs=9 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/capitalstructure/CapitalStructureAnalysisFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/capitalstructure/capital_structure_analysis_formulas.py` | ported | size=10144 defs=31 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/capitalstructure/CapitalStructureScenarioEngine.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/capitalstructure/capital_structure_scenario_engine.py` | ported | size=8491 defs=7 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/capitalstructure/CapitalStructureScenarioInput.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/capitalstructure/capital_structure_scenario_input.py` | ported | size=1264 defs=2 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/capitalstructure/CapitalStructureScenarioResult.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/capitalstructure/capital_structure_scenario_result.py` | ported | size=870 defs=0 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/capitalstructure/FinancingPlan.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/capitalstructure/financing_plan.py` | ported | thin-complete size=1018 java=315 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/cashflow/CashFlowManagementFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/cashflow/cash_flow_management_formulas.py` | ported | size=6291 defs=22 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/core/AdditionalCorporateFinanceFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/core/additional_corporate_finance_formulas.py` | ported | size=14883 defs=50 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/credit/CreditRiskFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/credit/credit_risk_formulas.py` | ported | size=5159 defs=11 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/esg/EsgCarbonFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/esg/esg_carbon_formulas.py` | ported | size=3500 defs=11 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/eval/FormulaEvalFlowDefaults.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/eval/formula_eval_flow_defaults.py` | ported | size=1788 defs=3 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/eval/FormulaEvalParamSpec.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/eval/formula_eval_param_spec.py` | ported | thin-complete size=672 java=129 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/eval/FormulaEvalSpec.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/eval/formula_eval_spec.py` | ported | size=2186 defs=2 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/eval/FormulaEvalTestSupport.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/eval/formula_eval_test_support.py` | ported | size=6501 defs=15 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/eval/FormulaEvaluateCatalogChecks.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/eval/formula_evaluate_catalog_checks.py` | ported | size=4435 defs=5 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/eval/FormulaEvaluateEngine.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/eval/formula_evaluate_engine.py` | ported | size=3592 defs=4 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/eval/FormulaEvaluateEngineChecks.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/eval/formula_evaluate_engine_checks.py` | ported | size=381 defs=1 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/eval/FormulaEvaluateGoldenCases.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/eval/formula_evaluate_golden_cases.py` | ported | size=813 defs=2 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/eval/FormulaEvaluateParams.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/eval/formula_evaluate_params.py` | ported | size=1333 defs=5 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/eval/FormulaEvaluatePhase1.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/eval/formula_evaluate_phase1.py` | ported | size=31635 defs=15 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/eval/FormulaEvaluatePhase2.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/eval/formula_evaluate_phase2.py` | ported | size=59689 defs=13 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/eval/FormulaEvaluatePhase3.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/eval/formula_evaluate_phase3.py` | ported | size=100420 defs=19 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/eval/FormulaEvaluatePhase4.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/eval/formula_evaluate_phase4.py` | ported | size=35978 defs=16 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/eval/FormulaEvaluatePhase5.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/eval/formula_evaluate_phase5.py` | ported | size=40953 defs=38 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/eval/FormulaEvaluateRequest.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/eval/formula_evaluate_request.py` | ported | size=650 defs=1 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/eval/FormulaEvaluateResponse.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/eval/formula_evaluate_response.py` | ported | size=1209 defs=3 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/eval/FormulaEvaluateValidationCases.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/eval/formula_evaluate_validation_cases.py` | ported | size=5968 defs=6 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/eval/FormulaExtendedGoldenCases.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/eval/formula_extended_golden_cases.py` | ported | size=2934 defs=3 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/eval/FormulaReviewGroupGoldenCases.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/eval/formula_review_group_golden_cases.py` | ported | size=2869 defs=4 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/eval/FormulaUiPhase.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/eval/formula_ui_phase.py` | ported | size=1560 defs=7 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/international/InternationalFinanceFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/international/international_finance_formulas.py` | ported | size=4994 defs=16 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/lease/Ifrs16LeaseFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/lease/ifrs16_lease_formulas.py` | ported | size=5300 defs=11 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/lease/Ifrs16LeasePeriod.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/lease/ifrs16_lease_period.py` | ported | size=479 defs=0 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/leverage/CapitalStructureFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/leverage/capital_structure_formulas.py` | ported | size=5102 defs=19 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/models/ApvFullFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/models/apv_full_formulas.py` | ported | size=3924 defs=7 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/models/ValuationModelsFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/models/valuation_models_formulas.py` | ported | size=8044 defs=22 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/options/OptionsFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/options/options_formulas.py` | ported | size=12888 defs=21 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/options/TrinomialOptionsFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/options/trinomial_options_formulas.py` | ported | size=9600 defs=13 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/path/FormulaDataSourceKind.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/path/formula_data_source_kind.py` | ported | size=854 defs=3 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/path/FormulaPathEngine.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/path/formula_path_engine.py` | ported | size=9363 defs=10 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/path/FormulaPathParamHints.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/path/formula_path_param_hints.py` | ported | size=7155 defs=2 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/path/FormulaPathRecursiveNode.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/path/formula_path_recursive_node.py` | ported | size=1455 defs=1 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/path/FormulaPathRegistry.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/path/formula_path_registry.py` | ported | size=2518 defs=4 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/path/FormulaPathSummary.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/path/formula_path_summary.py` | ported | thin-complete size=987 java=332 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/portfolio/EfficientFrontierFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/portfolio/efficient_frontier_formulas.py` | ported | size=6718 defs=13 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/portfolio/PortfolioManagementFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/portfolio/portfolio_management_formulas.py` | ported | size=8595 defs=22 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/ratio/FinancialRatioFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/ratio/financial_ratio_formulas.py` | ported | size=3436 defs=20 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/risk/FactorModelFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/risk/factor_model_formulas.py` | ported | size=3912 defs=7 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/risk/RiskReturnFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/risk/risk_return_formulas.py` | ported | size=16682 defs=48 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/risk/ValueAtRiskFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/risk/value_at_risk_formulas.py` | ported | size=2175 defs=5 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/scenario/ApvCapitalStructureScenarioEngine.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/scenario/apv_capital_structure_scenario_engine.py` | ported | size=7250 defs=7 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/scenario/ApvScenarioOverlay.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/scenario/apv_scenario_overlay.py` | ported | size=721 defs=1 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/scenario/FinanceScenarioEngine.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/scenario/finance_scenario_engine.py` | ported | size=7036 defs=6 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/scenario/PortfolioScenarioEngine.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/scenario/portfolio_scenario_engine.py` | ported | size=10542 defs=16 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/scenario/PortfolioScenarioInput.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/scenario/portfolio_scenario_input.py` | ported | size=1062 defs=1 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/scenario/PortfolioScenarioResult.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/scenario/portfolio_scenario_result.py` | ported | size=695 defs=0 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/scenario/RebalanceTrade.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/scenario/rebalance_trade.py` | ported | thin-complete size=1028 java=308 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/simulation/MonteCarloSimulationFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/simulation/monte_carlo_simulation_formulas.py` | ported | size=7521 defs=13 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/statements/FinancialStatementsFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/statements/financial_statements_formulas.py` | ported | size=2922 defs=11 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/stock/StockValuationFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/stock/stock_valuation_formulas.py` | ported | size=2616 defs=11 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/structured/StructuredProductFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/structured/structured_product_formulas.py` | ported | size=4449 defs=12 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/tax/CorporateTaxFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/tax/corporate_tax_formulas.py` | ported | size=6466 defs=22 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/tvm/TimeValueOfMoneyFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/tvm/time_value_of_money_formulas.py` | ported | size=7440 defs=21 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/formula/working/WorkingCapitalFormulas.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/working/working_capital_formulas.py` | ported | size=3001 defs=10 |
| fn.ctx | `uk.fn/fn.ctx/func/func.dom/src/main/java/func/dom/service/CorporateFinanceFormulaService.java` | `uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/corporate_finance_formula_service.py` | ported | colocated: uk.fn/fn.ctx/func/func.dom/src/main/python/func/dom/formula/corporate_finance_formula_service.py; size=7592 defs=12 |
| fn.ctx | `uk.fn/fn.ctx/func/func.infra/src/main/java/func/infra/FuncInfraMarker.java` | `uk.fn/fn.ctx/func/func.infra/src/main/python/func/infra/func_infra_marker.py` | n/a-marker | empty Java marker; no Python package marker required |
| fn.ctx | `uk.fn/fn.ctx/func/func.pub/src/main/java/func/pub/FuncPubMarker.java` | `uk.fn/fn.ctx/func/func.pub/src/main/python/func/pub/func_pub_marker.py` | n/a-marker | empty Java marker; no Python package marker required |
| fn.ctx | `uk.fn/fn.ctx/func/func.pubimp/src/main/java/func/pubimp/FuncPubImpMarker.java` | `uk.fn/fn.ctx/func/func.pubimp/src/main/python/func/pubimp/func_pub_imp_marker.py` | n/a-marker | empty Java marker; no Python package marker required |
| fn.ctx | `uk.fn/fn.ctx/func/func.ws/src/main/java/func/ws/FuncWsMarker.java` | `uk.fn/fn.ctx/func/func.ws/src/main/python/func/ws/func_ws_marker.py` | n/a-marker | empty Java marker; no Python package marker required |
| fn.ctx | `uk.fn/fn.ctx/func/func.ws/src/main/java/func/ws/formula/FormulaWebService.java` | `uk.fn/fn.ctx/func/func.ws/src/main/python/func/ws/formula/formula_web_service.py` | ported | size=7033 defs=22 |

## Fail list (stub|missing) — must clear in W1–W4


## Test-only Java (n/a)

Count: 31 under `uk.core/**/src/test/java` — not required for runtime parity.

## Host / JPA / Marker (n/a)

- n/a-host: 12 (Spring Boot → Django host)
- n/a-jpa: 0 (pure JPA entity/converter)
- n/a-marker: 8 (empty package markers)

