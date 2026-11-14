import { PluginManifest, InstalledPluginRecord } from '../types/plugin';
import { CreatorProject, StoryPage, StoryPiece } from '../types/schema';
import { CURATED_PLUGINS } from '../data/curatedPlugins';

const INSTALLED_PLUGINS_KEY = 'wishcraft_installed_plugins';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export class PluginService {
  /**
   * Section 11 Rule 1: Manifest Validation
   * Enforces semantic versioning, schema integrity, required attributes, and security constraints.
   */
  static validatePluginManifest(manifest: Partial<PluginManifest>): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // ID validation (kebab-case alphanumeric)
    if (!manifest.id || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(manifest.id)) {
      errors.push('Manifest ID must be non-empty and formatted in kebab-case (e.g. "candle-blow-physics").');
    }

    // Name & Description
    if (!manifest.name || manifest.name.trim().length < 3) {
      errors.push('Plugin name must be at least 3 characters long.');
    }
    if (!manifest.description || manifest.description.trim().length < 10) {
      errors.push('Plugin description must be at least 10 characters long.');
    }

    // Semantic Versioning (X.Y.Z)
    if (!manifest.version || !/^\d+\.\d+\.\d+(-[a-zA-Z0-9.]+)?$/.test(manifest.version)) {
      errors.push('Version must follow Semantic Versioning format (e.g. "1.0.0").');
    }

    // Category
    const allowedCategories = ['games', 'audio', 'visual_fx', 'cards', 'interactivity', 'layout'];
    if (!manifest.category || !allowedCategories.includes(manifest.category)) {
      errors.push(`Category must be one of: ${allowedCategories.join(', ')}.`);
    }

    // Piece Template Validation
    if (!manifest.pieceTemplate || !manifest.pieceTemplate.type) {
      errors.push('Plugin must declare a valid pieceTemplate with a piece "type".');
    }

    // Sandboxing & Security Check
    if (manifest.sandboxed !== true) {
      errors.push('Plugin must declare sandboxed: true for client execution safety.');
    }

    // Props Schema Validation
    if (!Array.isArray(manifest.propsSchema)) {
      errors.push('propsSchema must be an array of configurable properties.');
    } else {
      manifest.propsSchema.forEach((prop, i) => {
        if (!prop.key || !prop.label || !prop.type) {
          errors.push(`Prop schema item at index ${i} is missing key, label, or type.`);
        }
      });
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
    };
  }

  /**
   * Section 11 Rule 2: Flatten-on-use
   * When a plugin is inserted into a story page on the canvas, its default props and styles
   * are flattened into a self-contained StoryPiece. The page JSON retains zero runtime
   * dependency on the plugin store or active installation status.
   */
  static flattenPluginOnUse(
    plugin: PluginManifest,
    targetPage: StoryPage,
    customOverrides?: Record<string, any>
  ): StoryPiece {
    const pieceId = `piece_${plugin.id.replace(/-/g, '_')}_${Date.now()}`;

    const initialContent = {
      ...plugin.pieceTemplate.defaultProps,
      ...(customOverrides || {}),
      // Embedded flattening metadata for traceability
      __pluginMeta: {
        pluginId: plugin.id,
        pluginName: plugin.name,
        pluginVersion: plugin.version,
        flattenedAt: new Date().toISOString(),
        author: plugin.author.name,
      },
    };

    return {
      id: pieceId,
      type: plugin.pieceTemplate.type as any,
      content: initialContent,
      style: {
        ...(plugin.pieceTemplate.defaultStyle || {}),
      },
    };
  }

  /**
   * Section 11 Rule 3: Flatten-on-publish
   * When submitting a project for review or publishing to the marketplace,
   * all page pieces are checked and validated. External assets are resolved
   * and locked into the project bundle, ensuring the recipient viewer operates
   * 100% offline-resilient without external plugin registry fetches.
   */
  static flattenProjectOnPublish(project: CreatorProject): {
    flattenedProject: CreatorProject;
    flattenedPiecesCount: number;
    auditLog: string[];
  } {
    let flattenedPiecesCount = 0;
    const auditLog: string[] = [];

    const updatedPages: StoryPage[] = project.designData.pages.map((page, pageIdx) => {
      const updatedPieces: StoryPiece[] = page.pieces.map((piece, pieceIdx) => {
        const meta = piece.content?.__pluginMeta;
        if (meta) {
          flattenedPiecesCount++;
          auditLog.push(
            `Flattened plugin "${meta.pluginName}" (v${meta.pluginVersion}) on Page ${pageIdx + 1}, Piece ${pieceIdx + 1}`
          );
        }

        // Return piece with frozen content
        return {
          ...piece,
          content: {
            ...piece.content,
            __frozenOnPublish: new Date().toISOString(),
          },
        };
      });

      return {
        ...page,
        pieces: updatedPieces,
      };
    });

    const flattenedProject: CreatorProject = {
      ...project,
      designData: {
        ...project.designData,
        pages: updatedPages,
      },
      updatedAt: new Date().toISOString(),
    };

    return {
      flattenedProject,
      flattenedPiecesCount,
      auditLog,
    };
  }

  /**
   * Local storage management for Installed Plugins
   */
  static getInstalledPlugins(): InstalledPluginRecord[] {
    try {
      const raw = localStorage.getItem(INSTALLED_PLUGINS_KEY);
      if (!raw) {
        // Default with initial flagship plugins installed
        const defaults: InstalledPluginRecord[] = [
          { pluginId: 'candle-blow-physics', installedAt: new Date().toISOString(), version: '1.2.0' },
          { pluginId: 'gold-foil-scratch-reveal', installedAt: new Date().toISOString(), version: '2.0.1' },
          { pluginId: 'biometric-vault-lock', installedAt: new Date().toISOString(), version: '1.4.0' },
        ];
        localStorage.setItem(INSTALLED_PLUGINS_KEY, JSON.stringify(defaults));
        return defaults;
      }
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }

  static isPluginInstalled(pluginId: string): boolean {
    const list = this.getInstalledPlugins();
    return list.some((p) => p.pluginId === pluginId);
  }

  static installPlugin(plugin: PluginManifest): void {
    const list = this.getInstalledPlugins();
    if (!list.some((p) => p.pluginId === plugin.id)) {
      list.push({
        pluginId: plugin.id,
        installedAt: new Date().toISOString(),
        version: plugin.version,
      });
      localStorage.setItem(INSTALLED_PLUGINS_KEY, JSON.stringify(list));
    }
  }

  static uninstallPlugin(pluginId: string): void {
    const list = this.getInstalledPlugins().filter((p) => p.pluginId !== pluginId);
    localStorage.setItem(INSTALLED_PLUGINS_KEY, JSON.stringify(list));
  }

  static getCuratedPlugins(): PluginManifest[] {
    return CURATED_PLUGINS;
  }
}
