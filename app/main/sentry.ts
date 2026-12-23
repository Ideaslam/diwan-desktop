import {app} from "electron/main";

import * as Sentry from "@sentry/electron/main";

import {getConfigItem} from "../common/config-util.ts";
import {dataCollection, errorReportingDsn} from "../common/sentry-util.ts";

export const sentryInit = (): void => {
  Sentry.init({
    dsn: errorReportingDsn,

    // Don't report errors in development or if disabled by the user.
    beforeSend: (event) =>
      app.isPackaged && getConfigItem("errorReporting", true) ? event : null,

    // We should ignore this error since it's harmless and we know the reason behind this
    // This error mainly comes from the console logs.
    // This is a temp solution until Sentry supports disabling the console logs
    ignoreErrors: ["does not appear to be a valid Diwan server"],

    dataCollection,

    /// sendTimeout: 30 // wait 30 seconds before considering the sending capture to have failed, default is 1 second
  });
};
