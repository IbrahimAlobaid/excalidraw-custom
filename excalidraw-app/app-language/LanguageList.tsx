import { useI18n, languages } from "@excalidraw/excalidraw/i18n";
import clsx from "clsx";
import React from "react";

import { useSetAtom } from "../app-jotai";

import { appLangCodeAtom } from "./language-state";

export const LanguageList = ({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) => {
  const { t, langCode } = useI18n();
  const setLangCode = useSetAtom(appLangCodeAtom);
  const isEnglish = langCode.startsWith("en");
  const isArabic = langCode.startsWith("ar");

  return (
    <div className={clsx("language-list", className)} style={style}>
      <div
        className="language-list__toggle"
        role="group"
        aria-label={t("labels.language")}
      >
        <button
          type="button"
          className={clsx("language-list__toggle-button", {
            "is-active": isEnglish,
          })}
          aria-pressed={isEnglish}
          aria-label={t("labels.languageToggle_english")}
          onClick={() => setLangCode("en")}
        >
          {t("labels.languageToggle_english")}
        </button>
        <button
          type="button"
          className={clsx("language-list__toggle-button", {
            "is-active": isArabic,
          })}
          aria-pressed={isArabic}
          aria-label={t("labels.languageToggle_arabic")}
          onClick={() => setLangCode("ar-SA")}
        >
          {t("labels.languageToggle_arabic")}
        </button>
      </div>
      <select
        className="dropdown-select dropdown-select__language language-list__select"
        onChange={({ target }) => setLangCode(target.value)}
        value={langCode}
        aria-label={t("buttons.selectLanguage")}
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.label}
          </option>
        ))}
      </select>
    </div>
  );
};
