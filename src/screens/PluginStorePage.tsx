import React, { useState } from 'react';
import { CURATED_PLUGINS } from '../data/curatedPlugins';
import { PluginManifest, PluginCategory } from '../types/plugin';
import { PluginService } from '../services/pluginService';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { FilterChip, StatusChip } from '../../ui/Chip';
import { Modal } from '../../ui/Modal';

interface PluginStorePageProps {
  onBack?: () => void;
  onOpenInStudio?: () => void;
}

export const PluginStorePage: React.FC<PluginStorePageProps> = ({
  onBack,
  onOpenInStudio,
}) => {
  const [plugins, setPlugins] = useState<PluginManifest[]>(CURATED_PLUGINS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPlugin, setSelectedPlugin] = useState<PluginManifest | null>(null);
  const [installedIds, setInstalledIds] = useState<string[]>(() =>
    PluginService.getInstalledPlugins().map((p) => p.pluginId)
  );

  const categories: { id: string; label: string; icon: string }[] = [
    { id: 'all', label: 'All Modules', icon: 'grid_view' },
    { id: 'games', label: 'Games & Challenges', icon: 'sports_esports' },
    { id: 'interactivity', label: 'Tap & Reveal', icon: 'auto_fix_high' },
    { id: 'cards', label: 'Vaults & Keepsakes', icon: 'style' },
    { id: 'audio', label: 'Music & Lo-Fi', icon: 'music_note' },
    { id: 'visual_fx', label: 'Particles & VFX', icon: 'sparkles' },
  ];

  const handleToggleInstall = (plugin: PluginManifest) => {
    if (installedIds.includes(plugin.id)) {
      PluginService.uninstallPlugin(plugin.id);
      setInstalledIds((prev) => prev.filter((id) => id !== plugin.id));
    } else {
      PluginService.installPlugin(plugin);
      setInstalledIds((prev) => [...prev, plugin.id]);
    }
  };

  const filteredPlugins = plugins.filter((plugin) => {
    const matchesCategory =
      selectedCategory === 'all' || plugin.category === selectedCategory;
    const matchesSearch =
      plugin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plugin.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plugin.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredPlugin = plugins.find((p) => p.id === 'candle-blow-physics') || plugins[0];

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      {/* Top Banner & Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-outline-variant/30 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-primary font-semibold text-xs tracking-wider uppercase">
                Section 11 Architecture
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span className="text-[11px] text-on-surface-variant font-medium">
                Offline Flatten-on-use Verified
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-on-surface tracking-tight">
              WishCraft Plugin & Component Store
            </h1>
            <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl leading-relaxed">
              Supercharge your bespoke wishes with physics-based mini-games, biometric secret vaults, golden scratch foils, and vinyl music players.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {onBack && (
              <Button variant="outline" size="sm" onClick={onBack}>
                ← Back
              </Button>
            )}
            {onOpenInStudio && (
              <Button variant="primary" size="sm" onClick={onOpenInStudio}>
                Open in Creator Studio ↗
              </Button>
            )}
          </div>
        </div>

        {/* Featured Flagship Plugin Hero Card */}
        {featuredPlugin && selectedCategory === 'all' && !searchQuery && (
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-zinc-900 via-neutral-900 to-purple-950 text-white p-6 sm:p-10 shadow-2xl border border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/30">
                  <span className="material-symbols-outlined text-[15px]">local_fire_department</span>
                  <span>Featured Flagship Release</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold leading-tight">
                  {featuredPlugin.name}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-lg">
                  {featuredPlugin.description}
                </p>

                <div className="flex items-center gap-4 pt-2">
                  <div className="flex items-center gap-1.5 text-xs text-zinc-300">
                    <span className="material-symbols-outlined text-amber-400 text-[18px]">star</span>
                    <span className="font-bold text-white">{featuredPlugin.rating}</span>
                    <span>({featuredPlugin.reviewsCount} reviews)</span>
                  </div>
                  <div className="h-4 w-px bg-white/20" />
                  <span className="text-xs text-zinc-300">
                    {featuredPlugin.installsCount.toLocaleString()} installs
                  </span>
                </div>

                <div className="flex items-center gap-3 pt-4">
                  <Button
                    variant={installedIds.includes(featuredPlugin.id) ? 'secondary' : 'primary'}
                    size="md"
                    onClick={() => handleToggleInstall(featuredPlugin)}
                    className="flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {installedIds.includes(featuredPlugin.id) ? 'check' : 'download'}
                    </span>
                    <span>
                      {installedIds.includes(featuredPlugin.id) ? 'Installed in Studio' : 'Install for Free'}
                    </span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="md"
                    onClick={() => setSelectedPlugin(featuredPlugin)}
                    className="text-white hover:bg-white/10"
                  >
                    View Manifest Specs
                  </Button>
                </div>
              </div>

              {/* Preview mock illustration */}
              <div className="relative flex justify-center items-center">
                <div className="w-[280px] h-[340px] rounded-[36px] bg-gradient-to-b from-[#fcd5be] to-[#fab1bc] p-5 shadow-2xl border-4 border-white/20 flex flex-col justify-between text-zinc-900 select-none transform hover:scale-[1.02] transition duration-300">
                  <div className="text-center pt-4">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-purple-900">
                      Live Plugin Demo
                    </span>
                    <h3 className="font-serif font-bold text-base mt-1">Make a Secret Wish</h3>
                  </div>
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <div className="flex justify-center gap-3">
                      <div className="w-4 h-16 bg-amber-100 rounded-full relative flex justify-center">
                        <span className="absolute -top-3 w-3 h-4 bg-amber-400 rounded-full animate-bounce" />
                      </div>
                      <div className="w-4 h-20 bg-amber-100 rounded-full relative flex justify-center">
                        <span className="absolute -top-3 w-3 h-4 bg-amber-400 rounded-full animate-bounce" />
                      </div>
                      <div className="w-4 h-16 bg-amber-100 rounded-full relative flex justify-center">
                        <span className="absolute -top-3 w-3 h-4 bg-amber-400 rounded-full animate-bounce" />
                      </div>
                    </div>
                    <span className="text-[11px] font-medium text-purple-950 bg-white/60 px-3 py-1 rounded-full backdrop-blur">
                      Blow or tap to extinguish 🔥
                    </span>
                  </div>
                  <div className="text-center pb-2">
                    <span className="text-[10px] text-zinc-700">Section 11 Sandboxed Component</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Search & Filter Toolbar */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full sm:w-96">
              <span className="material-symbols-outlined absolute left-3.5 top-2.5 text-zinc-400 text-[18px]">
                search
              </span>
              <input
                type="text"
                placeholder="Search plugins, mechanics, tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-surface-container border border-outline-variant/40 rounded-full pl-10 pr-4 py-2 text-xs text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
              />
            </div>

            <div className="text-xs text-on-surface-variant">
              Showing <strong>{filteredPlugins.length}</strong> plugin modules
            </div>
          </div>

          {/* Category Chips Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            {categories.map((cat) => (
              <FilterChip
                key={cat.id}
                label={cat.label}
                selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                size="md"
              />
            ))}
          </div>
        </div>

        {/* Grid of Plugin Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlugins.map((plugin) => {
            const isInstalled = installedIds.includes(plugin.id);

            return (
              <Card
                key={plugin.id}
                variant="outlined"
                padding="none"
                className="group flex flex-col justify-between overflow-hidden hover:shadow-xl transition-all duration-300 border-outline-variant/40 hover:border-primary/50"
              >
                {/* Image Header with Price Badge */}
                <div className="relative h-44 overflow-hidden bg-zinc-100">
                  <img
                    src={plugin.thumbnailUrl}
                    alt={plugin.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-3 right-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-bold shadow-md ${
                        plugin.priceINR === 0
                          ? 'bg-emerald-600 text-white'
                          : 'bg-zinc-900 text-white'
                      }`}
                    >
                      {plugin.priceINR === 0 ? 'FREE' : `₹${plugin.priceINR}`}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-white text-[11px]">
                    <span className="material-symbols-outlined text-[14px]">
                      {plugin.icon}
                    </span>
                    <span className="capitalize">{plugin.category}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-on-surface-variant">
                      <div className="flex items-center gap-1.5">
                        <img
                          src={plugin.author.avatar}
                          alt={plugin.author.name}
                          className="w-4 h-4 rounded-full object-cover"
                        />
                        <span className="font-medium text-on-surface">{plugin.author.name}</span>
                        {plugin.author.verified && (
                          <span className="material-symbols-outlined text-primary text-[13px]">
                            verified
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-[10px]">v{plugin.version}</span>
                    </div>

                    <h3 className="font-semibold text-base text-on-surface group-hover:text-primary transition">
                      {plugin.name}
                    </h3>
                    <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                      {plugin.shortDescription}
                    </p>
                  </div>

                  {/* Rating & Stats */}
                  <div className="pt-3 border-t border-outline-variant/30 flex items-center justify-between text-xs text-on-surface-variant">
                    <div className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-amber-500 text-[16px]">
                        star
                      </span>
                      <span className="font-semibold text-on-surface">{plugin.rating}</span>
                      <span className="text-[11px]">({plugin.reviewsCount})</span>
                    </div>
                    <span>{plugin.installsCount.toLocaleString()} installs</span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-1">
                    <Button
                      variant={isInstalled ? 'secondary' : 'primary'}
                      size="sm"
                      onClick={() => handleToggleInstall(plugin)}
                      className="flex-1 flex items-center justify-center gap-1.5"
                    >
                      <span className="material-symbols-outlined text-[15px]">
                        {isInstalled ? 'check' : 'add'}
                      </span>
                      <span>{isInstalled ? 'Installed' : 'Install Plugin'}</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedPlugin(plugin)}
                      className="text-on-surface-variant"
                    >
                      Details
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Plugin Details Modal */}
      {selectedPlugin && (
        <Modal
          isOpen={Boolean(selectedPlugin)}
          onClose={() => setSelectedPlugin(null)}
          title={selectedPlugin.name}
          size="lg"
          footer={
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-2">
                <StatusChip status="live" label="Sandboxed & Verified" size="sm" />
                <span className="text-xs text-zinc-500 font-mono">
                  {selectedPlugin.id} @ v{selectedPlugin.version}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => setSelectedPlugin(null)}>
                  Close
                </Button>
                <Button
                  variant={installedIds.includes(selectedPlugin.id) ? 'secondary' : 'primary'}
                  size="sm"
                  onClick={() => handleToggleInstall(selectedPlugin)}
                >
                  {installedIds.includes(selectedPlugin.id) ? 'Uninstall Plugin' : 'Install into Studio'}
                </Button>
              </div>
            </div>
          }
        >
          <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-1">
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-200">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">{selectedPlugin.icon}</span>
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-zinc-900">{selectedPlugin.name}</h4>
                <p className="text-xs text-zinc-600 leading-relaxed">{selectedPlugin.description}</p>
              </div>
            </div>

            {/* Spec Section 11 Props Schema Inspector */}
            <div className="space-y-2">
              <h5 className="text-xs font-semibold text-zinc-700 uppercase tracking-wider">
                Configurable Props Schema
              </h5>
              <div className="space-y-1.5">
                {selectedPlugin.propsSchema.map((prop) => (
                  <div
                    key={prop.key}
                    className="p-2.5 rounded-xl border border-zinc-200 bg-white flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-semibold text-zinc-800">{prop.label}</span>
                      <span className="font-mono text-[11px] text-zinc-400 ml-2">({prop.key})</span>
                    </div>
                    <span className="font-mono text-[11px] bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded">
                      {prop.type} (default: {String(prop.default)})
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 11 Flatten Rules Explainer */}
            <div className="p-3.5 rounded-xl bg-purple-50/70 border border-purple-200/60 text-xs text-purple-900 space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-purple-950">
                <span className="material-symbols-outlined text-[16px]">info</span>
                <span>Section 11 Flatten-on-use & Flatten-on-publish</span>
              </div>
              <p className="text-[11px] text-purple-900/80 leading-relaxed">
                When you add this plugin piece to your canvas, its properties are fully frozen and flattened directly into the wish project JSON. Even if this plugin is uninstalled or updated, your live wish will continue functioning smoothly for recipients.
              </p>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
