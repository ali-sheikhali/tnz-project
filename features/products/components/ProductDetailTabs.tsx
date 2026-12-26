"use client";

import { useState } from "react";
import type { ProductType } from "../types/productTypes";

type Props = {
  description: string;
  expandedDescription?: ProductType["expandedDescription"];
  specifications?: ProductType["specifications"];
  approvals?: ProductType["approvals"];
  downloads?: ProductType["downloads"];
};

type TabKey = "description" | "specifications" | "downloads";

export default function ProductDetailTabs({
  description,
  expandedDescription,
  specifications,
  approvals,
  downloads,
}: Props) {
  // description tab is open by default; null = all panels closed
  const [activeTab, setActiveTab] = useState<TabKey | null>("description");

  const tabs: { key: TabKey; label: string }[] = [
    { key: "description", label: "توضیحات" },
    { key: "specifications", label: "مشخصات فنی" },
    { key: "downloads", label: "دانلودها" },
  ];

  const toggleTab = (key: TabKey) => {
    setActiveTab((current) => (current === key ? null : key));
  };

  return (
    <div className="mt-16 border-t border-gold/40 pt-8">
      {/* ------------------------------ tab buttons ------------------------------ */}
      <div className="flex flex-wrap gap-6 border-b border-gray-800">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => toggleTab(tab.key)}
            aria-expanded={activeTab === tab.key}
            className={`relative -mb-px cursor-pointer pb-4 text-sm font-bold transition-colors duration-300 md:text-base ${
              activeTab === tab.key
                ? "border-b-2 border-gold text-gold"
                : "border-b-2 border-transparent text-gray-300 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ------------------------------- description ------------------------------- */}
      {activeTab === "description" && (
        <div className="mt-8">
          {expandedDescription && expandedDescription.length > 0 ? (
            <div className="grid gap-6 lg:grid-cols-2">
              {expandedDescription.map((section) => (
                <div
                  key={section.title}
                  className="rounded-sm border border-gray-800 bg-neutral-950 p-6 md:p-7"
                >
                  <h3 className="flex items-center gap-3 text-lg font-bold text-white">
                    <span className="h-6 w-1 rounded-full bg-gold" />
                    {section.title}
                  </h3>

                  {section.paragraphs?.map((paragraph, index) => (
                    <p
                      key={index}
                      className="mt-4 text-sm leading-8 text-gray-300"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.features && section.features.length > 0 && (
                    <ul className="mt-5 space-y-3">
                      {section.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm text-gray-200"
                        >
                          <svg
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                            aria-hidden="true"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0l-3.5-3.5a1 1 0 1 1 1.4-1.4l2.8 2.8 6.8-6.8a1 1 0 0 1 1.4 0Z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm leading-8 text-gray-300">{description}</p>
          )}
        </div>
      )}

      {/* ----------------------------- specifications ----------------------------- */}
      {activeTab === "specifications" && (
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {specifications && specifications.length > 0 && (
            <div className="rounded-sm border border-gray-800 bg-neutral-950 p-6 md:p-7">
              <h3 className="text-lg font-bold text-white">مشخصات فنی</h3>
              <dl className="mt-5 divide-y divide-gray-800">
                {specifications.map((spec) => (
                  <div
                    key={spec.title}
                    className="flex items-center justify-between gap-4 py-3"
                  >
                    <dt className="text-sm text-gray-400">{spec.title}</dt>
                    <dd className="text-sm font-bold text-white">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {approvals && approvals.length > 0 && (
            <div className="rounded-sm border border-gray-800 bg-neutral-950 p-6 md:p-7">
              <h3 className="text-lg font-bold text-white">
                استانداردها و تأییدیه‌ها
              </h3>
              <div className="mt-5 flex flex-wrap gap-3">
                {approvals.map((approval) => (
                  <span
                    key={approval}
                    className="rounded-sm border border-gold/50 bg-gold/10 px-4 py-2 text-sm font-bold text-gold"
                  >
                    {approval}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* -------------------------------- downloads -------------------------------- */}
      {activeTab === "downloads" && (
        <div className="mt-8">
          {downloads && downloads.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {downloads.map((download) => (
                <a
                  key={download.file}
                  href={download.file}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-sm border border-gray-800 bg-neutral-950 p-5 transition-colors hover:border-gold"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-gold/10 text-xs font-bold text-gold">
                      {download.fileType}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white transition-colors group-hover:text-gold">
                        {download.title}
                      </p>
                      {download.fileSize && (
                        <p className="mt-1 text-xs text-gray-400">
                          {download.fileSize}
                        </p>
                      )}
                    </div>
                  </div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-5 w-5 shrink-0 text-gold"
                    aria-hidden="true"
                  >
                    <path d="M12 4v11m0 0 4-4m-4 4-4-4M4 18v2h16v-2" />
                  </svg>
                </a>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-300">
              مستندی برای این محصول موجود نیست.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
