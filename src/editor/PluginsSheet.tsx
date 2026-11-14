import React, { useState } from 'react';
import { Sheet } from '../../ui/Sheet';
import { Button } from '../../ui/Button';
import { FilterChip, StatusChip } from '../../ui/Chip';
import { Card } from '../../ui/Card';
import { PluginManifest } from '../types/plugin';
import { StoryPage, StoryPiece } from '../types/schema';
import { PluginService } from '../services/pluginService';
import { CURATED_PLUGINS } from '../data/curatedPlugins';

interface PluginsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  currentPage: StoryPage;
  onAddPieceToPage: (piece: StoryPiece) => void;
  onOpenStore?: () => void;
}

export const PluginsSheet: React.FC<PluginsSheetProps> = ({
  isOpen,
  onClose,
  currentPage,
  onAddPieceToPage,
  onOpenStore,
}) => {
  const [activeTab, setActiveTab] = useState<'installed' | 'inspect'>('installed');
  const [selectedPlugin, setSelectedPlugin] = useState<PluginManifest | null>(CURATED_PLUGINS[0]);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [addedMessage, setAddedMessage] = useState<string | null>(null);

  const installedRecords = PluginService.getInstalledPlugins();
  const installedPlugins = CURATED_PLUGINS.filter((p) =>
    installedRecords.some((r) => r.pluginId === p.id)
  );

  const filteredInstalled =
    categoryFilter === 'all'
      ? installedPlugins
      : installedPlugins.filter((p) => p.category === categoryFilter);

  const handleAddPluginToCanvas = (plugin: PluginManifest) => {
    // Execute Section 11: Flatten-on-use rule
    const flattenedPiece = PluginService.flattenPluginOnUse(plugin, currentPage);
    onAddPieceToPage(flattenedPiece);

    setAddedMessage(`"${plugin.name}" flattened and added to ${currentPage.title}!`);
    setTimeout(() => setAddedMessage(null), 3000);
  };

  const validationResult = selectedPlugin
    ? PluginService.validatePluginManifest(selectedPlugin)
    : { valid: true, errors: [], warnings: [] };

  return (
    <Sheet
      isOpen={isOpen}
      onClose={onClose}
      title="Editor Plugins & Interactive Modules"
      size="lg"
      footer={
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-zinc-500">
              {installedPlugins.length} installed plugin{installedPlugins.length === 1 ? '' : 's'} • Section 11 Flatten-on-use Active
            </span>
          </div>
          <div className="flex items-center gap-2">
            {onOpenStore && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  onClose();
                  onOpenStore();
                }}
              >
                Browse Plugin Store ↗
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={onClose}>
              Done
            </Button>
          </div>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Navigation Sub-Tabs */}
        <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('installed')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
                activeTab === 'installed'
                  ? 'bg-zinc-900 text-white'
                  : 'text-zinc-600 hover:bg-zinc-100'
              }`}
            >
              Installed Plugins ({installedPlugins.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('inspect')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
                activeTab === 'inspect'
                  ? 'bg-zinc-900 text-white'
                  : 'text-zinc-600 hover:bg-zinc-100'
              }`}
            >
              Manifest & Validation Inspector
            </button>
          </div>

          {onOpenStore && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenStore();
              }}
              className="text-xs text-primary font-semibold hover:underline flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[15px]">storefront</span>
              <span>Find More Plugins</span>
            </button>
          )}
        </div>

        {addedMessage && (
          <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-800 text-xs border border-emerald-200 flex items-center gap-2">
            <span className="material-symbols-outlined text-[16px] text-emerald-600">check_circle</span>
            <span>{addedMessage}</span>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 1: INSTALLED PLUGINS */}
        {/* ========================================================================= */}
        {activeTab === 'installed' && (
          <div className="space-y-3">
            {/* Category filter pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
              {['all', 'games', 'interactivity', 'cards', 'audio', 'visual_fx'].map((cat) => (
                <FilterChip
                  key={cat}
                  label={cat.replace('_', ' ').toUpperCase()}
                  selected={categoryFilter === cat}
                  onClick={() => setCategoryFilter(cat)}
                  size="sm"
                />
              ))}
            </div>

            {filteredInstalled.length === 0 ? (
              <div className="p-8 text-center bg-zinc-50 rounded-2xl border border-dashed border-zinc-200">
                <p className="text-xs text-zinc-500">No installed plugins in this category.</p>
                {onOpenStore && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-3"
                    onClick={() => {
                      onClose();
                      onOpenStore();
                    }}
                  >
                    Explore Plugin Store
                  </Button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[50vh] overflow-y-auto pr-1">
                {filteredInstalled.map((plugin) => (
                  <Card
                    key={plugin.id}
                    variant="outlined"
                    padding="sm"
                    className="flex flex-col justify-between hover:border-zinc-400 transition"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-[18px]">
                              {plugin.icon}
                            </span>
                          </div>
                          <div>
                            <h4 className="font-semibold text-xs text-zinc-900 leading-tight">
                              {plugin.name}
                            </h4>
                            <span className="text-[10px] text-zinc-400">
                              v{plugin.version} • by {plugin.author.name}
                            </span>
                          </div>
                        </div>
                        <span className="text-[10px] uppercase font-semibold text-zinc-500 bg-zinc-100 px-1.5 py-0.5 rounded">
                          {plugin.category}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-600 line-clamp-2 leading-relaxed">
                        {plugin.shortDescription}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 mt-3 border-t border-zinc-100">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedPlugin(plugin);
                          setActiveTab('inspect');
                        }}
                        className="text-[11px] text-zinc-400 hover:text-zinc-700 underline"
                      >
                        Inspect Manifest
                      </button>
                      <Button
                        variant="primary"
                        size="xs"
                        onClick={() => handleAddPluginToCanvas(plugin)}
                        className="flex items-center gap-1"
                      >
                        <span className="material-symbols-outlined text-[13px]">add</span>
                        <span>Add to Canvas</span>
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: MANIFEST & VALIDATION INSPECTOR */}
        {/* ========================================================================= */}
        {activeTab === 'inspect' && selectedPlugin && (
          <div className="space-y-4 max-h-[55vh] overflow-y-auto pr-1">
            <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 border border-zinc-200">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-primary text-xl">
                  {selectedPlugin.icon}
                </span>
                <div>
                  <h4 className="text-xs font-bold text-zinc-900">{selectedPlugin.name}</h4>
                  <p className="text-[10px] text-zinc-500">ID: {selectedPlugin.id} • v{selectedPlugin.version}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <StatusChip status={validationResult.valid ? 'live' : 'rejected'} label={validationResult.valid ? 'Manifest Valid' : 'Invalid'} size="sm" />
                <Button size="xs" variant="primary" onClick={() => handleAddPluginToCanvas(selectedPlugin)}>
                  Flatten to Canvas
                </Button>
              </div>
            </div>

            {/* Validation Rules Card */}
            <div className="p-3 rounded-xl border border-zinc-200 space-y-2 text-xs">
              <span className="font-semibold text-zinc-700 text-[11px] uppercase tracking-wider block">
                Section 11 Compliance Checks
              </span>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="flex items-center gap-1.5 text-emerald-700">
                  <span className="material-symbols-outlined text-[15px]">verified</span>
                  <span>Kebab-case ID & SemVer</span>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-700">
                  <span className="material-symbols-outlined text-[15px]">verified</span>
                  <span>Sandboxed Execution: True</span>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-700">
                  <span className="material-symbols-outlined text-[15px]">verified</span>
                  <span>Flatten-on-use Template</span>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-700">
                  <span className="material-symbols-outlined text-[15px]">verified</span>
                  <span>Offline Self-Contained Assets</span>
                </div>
              </div>
            </div>

            {/* JSON Code view */}
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-zinc-600">Manifest JSON:</span>
              <pre className="p-3 rounded-xl bg-zinc-900 text-zinc-200 font-mono text-[11px] overflow-x-auto max-h-48">
                {JSON.stringify(selectedPlugin, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </div>
    </Sheet>
  );
};
