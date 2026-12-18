# Changelog 

This is an automatic Changelog history of versions generated using the command: **qcobjects v-changelog > CHANGELOG.md**

## v2.7.8

	- docs: point both FOSSA badges at the maintained QCObjects/qcobjects-sdk
	  project and filter their status and report links by license issues

## v2.7.7

	- release: require qcobjects-cli >=2.9.2 so release metadata waits for
	  registry propagation with bounded ten-minute retries before validating
	  the exact package and provenance commit

## v2.7.6

	- release: delegate GitHub Release metadata synchronization to
	  qcobjects-cli >=2.9.1, including post-publish provenance validation
	  and manual backfill without republication

## v2.7.5

	- build: delegate the canonical SDK pipeline to qcobjects build:sdk from
	  qcobjects-cli 2.8.0, including tests, all bundles, and idempotent
	  declaration post-processing
	- lint: mark the intentional dynamic i18n import as void and remove a
	  redundant SessionUserToken type assertion

## v2.7.1

	- fix: remove three throw-stubs shadowing base-class implementations (addComponentHelper/onpress/thread)
	- fix(splashscreen): guard constructor body access (body?.getAttribute/style)

## v2.7.0

	- fix: adapt to core 2.7.0 (global.get/set → get/set, componentsStack; slider event delegation)

## v2.6.2

	- fix: repository.url QuickCorp -> QCObjects/qcobjects-sdk (Sigstore provenance E422)

## v2.6.1

	- fix: externalize qcobjects in the bundle (stop inlining stale core; no more node:process in dist)
	- fix: devDependencies/peerDependencies qcobjects range -> >=2.5.142
	- fix: bugs.url QuickCorp -> QCObjects (Sigstore provenance E422 guard)

## v2.6.0

	- License migration LGPLv3 → MIT (LICENSE.txt, package.json, source headers)
	- See product-specs 09-license and 15-unified-vision-v3 (Phase 1)

## v0 -> v0.0

	- DataGridController exec runComponentHelpers when done for subcomponents
	- DataGridController for components
	- FormController
	- FormValidations
	- New Version
	- Paginated Datagrid Controller
	- SwaggerUIComponent && SwaggerUIController
	- TransitionEffect Class for using with effectClass attribute in component HTML tag
	- VideoSplashScreenComponent
	- [DataGridController][addSubcomponents] fix cached & shadowed attributes for subcomponent
	- [DataGridController][addSubcomponents] fix done method
	- _DOMCreateElement
	- __dataIndex and __dataLength for DataGridComponent
	- adding scripts for git version
	- blur && focus binding events FormField
	- colored border helper function for BasicLayout
	- css modal
	- default basePath remoteSDK for ModalComponent
	- fix DataGridController name of subcomponent class
	- fix FormController
	- fix ModalComponent
	- fix addSubcomponents in DataGridController
	- fix isBrowser
	- fixing DataGridController
	- github actions integration
	- i18n only when is executing in browser
	- i18n_messages
	- isInvalid FormController
	- modal
	- modal enclosure component
	- moving TransitionEffect out of SDK
	- normalizing the use of module.exports
	- returning global when module.exports
	- shadowed component
	- swagger-ui controller
	- swagger-ui template
	- upgrade
## v0 -> v0.1

	- New Version
	- Paginated Datagrid Controller
