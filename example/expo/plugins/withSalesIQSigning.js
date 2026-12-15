// Config plugin: sign device builds the same way the bare sample (../example/ios) does.
//
// The bare sample uses manual signing with the team's shared development profile
// `mobilistendevelopment2026` (team UBSBK9A7V2). It covers `com.mobilisten.development`,
// includes the `aps-environment` entitlement, and is already installed on team Macs.
// Automatic signing cannot create a profile here, so `expo run:ios --device` fails with
// "No profiles for 'com.mobilisten.development' were found" unless we mirror that setup.
//
// Expo CLI skips its own auto-signing when every app target already has a DEVELOPMENT_TEAM,
// so setting the team here also keeps `expo run:ios` from rewriting the project to Automatic.
//
// Simulator builds keep an empty profile, exactly as the bare sample does.
//
// Not on the Zoho team? Pass your own `teamId` and `profileName` in app.json, or remove this
// plugin from app.json and let Xcode manage signing (open ios/MobilistenDemo.xcworkspace,
// select the target, Signing & Capabilities, choose your team).
const { withXcodeProject, IOSConfig } = require('expo/config-plugins'); // No I18N

const DEFAULTS = {
  teamId: 'UBSBK9A7V2', // No I18N
  profileName: 'mobilistendevelopment2026' // No I18N
};

const withSalesIQSigning = (config, props = {}) => {
  const { teamId, profileName } = { ...DEFAULTS, ...props };

  return withXcodeProject(config, (config) => {
    const project = config.modResults;
    const targets = IOSConfig.Target.findSignableTargets(project);

    for (const [nativeTargetId, nativeTarget] of targets) {
      IOSConfig.XcodeUtils.getBuildConfigurationsForListId(
        project,
        nativeTarget.buildConfigurationList
      )
        .filter(([, item]) => item.buildSettings.PRODUCT_NAME)
        .forEach(([, item]) => {
          const settings = item.buildSettings;
          settings.CODE_SIGN_STYLE = 'Manual'; // No I18N
          settings.DEVELOPMENT_TEAM = teamId;
          settings['"CODE_SIGN_IDENTITY[sdk=iphoneos*]"'] = '"Apple Development"'; // No I18N
          // No profile for the simulator; the named profile for real devices.
          settings.PROVISIONING_PROFILE_SPECIFIER = '""';
          settings['"PROVISIONING_PROFILE_SPECIFIER[sdk=iphoneos*]"'] = profileName; // No I18N
        });

      Object.entries(IOSConfig.XcodeUtils.getProjectSection(project))
        .filter(IOSConfig.XcodeUtils.isNotComment)
        .forEach(([, item]) => {
          item.attributes.TargetAttributes = item.attributes.TargetAttributes || {};
          item.attributes.TargetAttributes[nativeTargetId] = {
            ...(item.attributes.TargetAttributes[nativeTargetId] || {}),
            DevelopmentTeam: teamId,
            ProvisioningStyle: 'Manual' // No I18N
          };
        });
    }

    return config;
  });
};

module.exports = withSalesIQSigning;
