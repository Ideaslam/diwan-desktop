import {html} from "../../../../common/html.ts";
import * as LinkUtil from "../../../../common/link-util.ts";
import {t} from "../../../../common/translation-util.ts";
import {generateNodeFromHtml} from "../../components/base.ts";
import * as DomainUtil from "../../utils/domain-util.ts";

type FindAccountsProperties = {
  $root: Element;
};

async function findAccounts(url: string): Promise<void> {
  if (url === "") {
    return;
  }

  if (!url.startsWith("http")) {
    url = "https://" + url;
  }

  await LinkUtil.openBrowser(new URL("/accounts/find", url));
}

export function initFindAccounts(properties: FindAccountsProperties): void {
  const $findAccounts = generateNodeFromHtml(html`
    <div class="settings-card certificate-card">
      <div class="certificate-input">
        <div>${t.__("Organization URL")}</div>
        <input
          class="setting-input-value"
          placeholder="${t.__("chat.your-organization.com")}"
          value="${DomainUtil.getDomains()[0]?.url ?? ""}"
        />
      </div>
      <div class="certificate-input">
        <button class="green w-150" id="find-accounts-button">
          ${t.__("Find accounts")}
        </button>
      </div>
    </div>
  `);
  properties.$root.append($findAccounts);
  const $findAccountsButton = $findAccounts.querySelector(
    "#find-accounts-button",
  )!;
  const $serverUrlField: HTMLInputElement = $findAccounts.querySelector(
    "input.setting-input-value",
  )!;

  $findAccountsButton.addEventListener("click", () => {
    void findAccounts($serverUrlField.value);
  });

  $serverUrlField.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
      void findAccounts($serverUrlField.value);
    }
  });

  $serverUrlField.addEventListener("input", () => {
    $serverUrlField.classList.toggle(
      "invalid-input-value",
      $serverUrlField.value === "",
    );
  });
}
