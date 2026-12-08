import React, { useState } from 'react';
import { Check, Download, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FONT_PRESETS, PALETTE_PRESETS } from '../data/templateDefaults';
import type { FontPresetId, PalettePresetId } from '../types/store';

export const TemplateCustomizerDrawer: React.FC = () => {
  const { config, updateConfig, resetConfig, isCustomizerOpen, setIsCustomizerOpen } = useStore();
  const [copiedJson, setCopiedJson] = useState(false);

  if (!isCustomizerOpen) return null;

  const handleExportJson = () => {
    const data = JSON.stringify(config, null, 2);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(data);
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2500);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Live Template Customizer"
    >
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs"
        onClick={() => setIsCustomizerOpen(false)}
      />

      <aside className="relative z-10 w-full max-w-md bg-[var(--sn-surface)] text-[var(--sn-text)] h-full flex flex-col border-l border-[var(--sn-border)] shadow-2xl">
        <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--sn-border)]">
          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="w-4 h-4 text-[var(--sn-accent)]" />
            <h2 className="font-display text-2xl font-medium">Template Customizer</h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCustomizerOpen(false)}
            aria-label="Close customizer"
            className="w-10 h-10 flex items-center justify-center border border-[var(--sn-border)] hover:border-[var(--sn-text)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6 text-sm">
          <p className="text-xs text-[var(--sn-text-muted)] leading-relaxed">
            Tailor branding, color palette, typography, promotional copy, and contact info in real
            time before deploying to your client.
          </p>

          {/* Brand Identity */}
          <section className="space-y-3">
            <h3 className="text-xs uppercase tracking-[0.15em] font-semibold text-[var(--sn-text)]">
              Brand Identity
            </h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <label className="block text-xs text-[var(--sn-text-muted)] mb-1">Store Name</label>
                <input
                  type="text"
                  value={config.brandName}
                  onChange={(e) => updateConfig({ brandName: e.target.value })}
                  className="w-full px-3 py-2 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-[var(--sn-text-muted)] mb-1">Monogram</label>
                <input
                  type="text"
                  maxLength={3}
                  value={config.logoMonogram}
                  onChange={(e) => updateConfig({ logoMonogram: e.target.value.toUpperCase() })}
                  className="w-full px-3 py-2 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-sm uppercase"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-[var(--sn-text-muted)] mb-1">Currency Symbol</label>
              <select
                value={config.currencySymbol}
                onChange={(e) => updateConfig({ currencySymbol: e.target.value })}
                className="w-full px-3 py-2 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-sm"
              >
                <option value="$">USD ($)</option>
                <option value="€">EUR (€)</option>
                <option value="£">GBP (£)</option>
                <option value="CHF ">CHF</option>
              </select>
            </div>
          </section>

          {/* Palette Presets */}
          <section className="space-y-3 pt-4 border-t border-[var(--sn-border)]">
            <h3 className="text-xs uppercase tracking-[0.15em] font-semibold text-[var(--sn-text)]">
              Color Palette & Gold Accent
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {(Object.keys(PALETTE_PRESETS) as PalettePresetId[]).map((presetKey) => {
                const preset = PALETTE_PRESETS[presetKey];
                const active = config.palettePreset === presetKey;
                return (
                  <button
                    key={presetKey}
                    type="button"
                    onClick={() =>
                      updateConfig({
                        palettePreset: presetKey,
                        customAccentHex: preset.accent,
                      })
                    }
                    className={`flex items-center justify-between px-3.5 py-2.5 border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[var(--sn-text)] bg-[var(--sn-surface-beige)]'
                        : 'border-[var(--sn-border)] hover:border-[var(--sn-text-muted)]'
                    }`}
                  >
                    <span className="text-xs font-medium">{preset.label}</span>
                    <span className="flex items-center gap-1">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: preset.surfaceInk }}
                      />
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: preset.surfaceBeige }}
                      />
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: preset.accent }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="text-xs text-[var(--sn-text-muted)]">Custom Accent Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={config.customAccentHex}
                  onChange={(e) => updateConfig({ customAccentHex: e.target.value })}
                  className="w-8 h-8 border border-[var(--sn-border)] cursor-pointer bg-transparent"
                />
                <span className="font-mono-tabular text-xs">{config.customAccentHex}</span>
              </div>
            </div>
          </section>

          {/* Typography */}
          <section className="space-y-3 pt-4 border-t border-[var(--sn-border)]">
            <h3 className="text-xs uppercase tracking-[0.15em] font-semibold text-[var(--sn-text)]">
              Typography Pairing
            </h3>
            <div className="space-y-2">
              {(Object.keys(FONT_PRESETS) as FontPresetId[]).map((fontKey) => {
                const font = FONT_PRESETS[fontKey];
                const active = config.fontPreset === fontKey;
                return (
                  <button
                    key={fontKey}
                    type="button"
                    onClick={() => updateConfig({ fontPreset: fontKey })}
                    className={`w-full px-3.5 py-2.5 border text-left text-xs transition-colors cursor-pointer ${
                      active
                        ? 'border-[var(--sn-text)] bg-[var(--sn-surface-beige)] font-medium'
                        : 'border-[var(--sn-border)] hover:border-[var(--sn-text-muted)]'
                    }`}
                  >
                    {font.label}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Hero & Promotional Copy */}
          <section className="space-y-3 pt-4 border-t border-[var(--sn-border)]">
            <h3 className="text-xs uppercase tracking-[0.15em] font-semibold text-[var(--sn-text)]">
              Campaign & Banners
            </h3>
            <div>
              <label className="block text-xs text-[var(--sn-text-muted)] mb-1">Hero Headline</label>
              <input
                type="text"
                value={config.heroHeadline}
                onChange={(e) => updateConfig({ heroHeadline: e.target.value })}
                className="w-full px-3 py-2 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-[var(--sn-text-muted)] mb-1">Announcement Bar</label>
              <input
                type="text"
                value={config.announcementText}
                onChange={(e) => updateConfig({ announcementText: e.target.value })}
                className="w-full px-3 py-2 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-sm"
              />
            </div>
            <label className="flex items-center gap-2 text-xs cursor-pointer">
              <input
                type="checkbox"
                checked={config.announcementEnabled}
                onChange={(e) => updateConfig({ announcementEnabled: e.target.checked })}
              />
              <span>Show top announcement bar</span>
            </label>
          </section>

          {/* Contact Information */}
          <section className="space-y-3 pt-4 border-t border-[var(--sn-border)]">
            <h3 className="text-xs uppercase tracking-[0.15em] font-semibold text-[var(--sn-text)]">
              Store Contact Info
            </h3>
            <div>
              <label className="block text-xs text-[var(--sn-text-muted)] mb-1">Concierge Email</label>
              <input
                type="email"
                value={config.contactEmail}
                onChange={(e) => updateConfig({ contactEmail: e.target.value })}
                className="w-full px-3 py-2 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-[var(--sn-text-muted)] mb-1">Studio Phone</label>
              <input
                type="text"
                value={config.contactPhone}
                onChange={(e) => updateConfig({ contactPhone: e.target.value })}
                className="w-full px-3 py-2 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-sm"
              />
            </div>
          </section>
        </div>

        <div className="p-5 border-t border-[var(--sn-border)] bg-[var(--sn-bg)] flex items-center gap-3">
          <button
            type="button"
            onClick={resetConfig}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 border border-[var(--sn-border)] text-xs font-medium hover:border-[var(--sn-text)] transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={handleExportJson}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[var(--sn-surface-ink)] text-white text-xs font-medium uppercase tracking-wider hover:bg-[var(--sn-accent)] transition-colors cursor-pointer whitespace-nowrap"
          >
            {copiedJson ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
            <span>{copiedJson ? 'Config Copied' : 'Copy Config JSON'}</span>
          </button>
        </div>
      </aside>
    </div>
  );
};
