import * as migration_20261013_233435_initial from './20261013_233435_initial';
import * as migration_20261117_010559_add_reset_password_requested_at from './20261117_010559_add_reset_password_requested_at';
import * as migration_20261117_012733_add_media_objectkey from './20261117_012733_add_media_objectkey';
import * as migration_20261117_014612_add_site_images from './20261117_014612_add_site_images';
import * as migration_20261210_215411_add_event_display_fields from './20261210_215411_add_event_display_fields';
import * as migration_20261213_114719_add_page_content from './20261213_114719_add_page_content';
import * as migration_20261213_125924_remove_stats from './20261213_125924_remove_stats';
import * as migration_20261214_120000_nola_2027_launch from './20261214_120000_nola_2027_launch';

export const migrations = [
  {
    up: migration_20261013_233435_initial.up,
    down: migration_20261013_233435_initial.down,
    name: '20261013_233435_initial',
  },
  {
    up: migration_20261117_010559_add_reset_password_requested_at.up,
    down: migration_20261117_010559_add_reset_password_requested_at.down,
    name: '20261117_010559_add_reset_password_requested_at',
  },
  {
    up: migration_20261117_012733_add_media_objectkey.up,
    down: migration_20261117_012733_add_media_objectkey.down,
    name: '20261117_012733_add_media_objectkey',
  },
  {
    up: migration_20261117_014612_add_site_images.up,
    down: migration_20261117_014612_add_site_images.down,
    name: '20261117_014612_add_site_images',
  },
  {
    up: migration_20261210_215411_add_event_display_fields.up,
    down: migration_20261210_215411_add_event_display_fields.down,
    name: '20261210_215411_add_event_display_fields',
  },
  {
    up: migration_20261213_114719_add_page_content.up,
    down: migration_20261213_114719_add_page_content.down,
    name: '20261213_114719_add_page_content',
  },
  {
    up: migration_20261213_125924_remove_stats.up,
    down: migration_20261213_125924_remove_stats.down,
    name: '20261213_125924_remove_stats',
  },
  {
    up: migration_20261214_120000_nola_2027_launch.up,
    down: migration_20261214_120000_nola_2027_launch.down,
    name: '20261214_120000_nola_2027_launch',
  },
];
