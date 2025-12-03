# Cloudinary Instructions

## Overview
- Unsigned client uploads via preset; transformations applied on delivery URLs.
- Central config lives in `config/cloudinary.ts`; upload helpers in `utils/cloudinary.ts`.

## Environment Variables
- `EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME`: Your Cloudinary cloud name.
- `EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET`: Upload preset name (must exist and be unsigned for client-side uploads).
- `EXPO_PUBLIC_CLOUDINARY_API_KEY`: Optional for admin-side usage; not used on client.
- `EXPO_CLOUDINARY_API_SECRET`: Server-side only; do not expose to client.

Example `.env` values used during verification:
```
EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME=dfdwraucv
EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET=unsigned_preset
EXPO_PUBLIC_CLOUDINARY_API_KEY=799649549839831
EXPO_CLOUDINARY_API_SECRET=HPcTdnnIDEYuh1yqP5y3VJnS-R0
```

## Upload Preset Setup
If you see “Upload preset not found”, create or update the preset.

Dashboard steps:
- Open https://cloudinary.com/console → Settings → Upload → Upload presets.
- Add preset with:
	- Name: `unsigned_preset` (or your chosen name)
	- Signing Mode: Unsigned
	- Resource type: Auto
	- Allowed formats: `jpg,png,gif,webp,avif`
	- Folder: `app-uploads`
	- Use filename: false
	- Unique filename: true
	- Overwrite: false
	- Tags: `mobile-app`

Admin API (server-side only): create a preset programmatically with Basic auth and fields: `name`, `unsigned: true`, `folder`, `use_filename`, `unique_filename`, `tags`, `allowed_formats`.

Recommendation presets:
- Profile: folder `profile-photos`, transform `w_400,h_400,c_fill,f_auto,q_auto`, formats `jpg,png,webp`.
- General: folder `app-uploads`, transform `w_1200,h_1200,c_limit,f_auto,q_auto`, formats `jpg,png,gif,webp,avif`.

## Implemented Helpers
- `uploadToCloudinary(uri, config, options?)`: Performs unsigned upload. Requires `uploadPreset` in config.
	- Supports options: `publicId`, `useFilename`, `uniqueFilename`, `overwrite`, `tags`, `context`, `format`, `quality`.
	- Do not apply transformations during unsigned upload; use delivery URL transformations.
- `getUrl(publicId, config, transformation?)`: Returns delivery URL; pass transformations like `{ width, height, crop, radius, gravity, quality }`.
- `getCloudinaryConfigForType(type)`: Preconfigured types: `profile` → `profile-photos`; `posts` → `user-posts`; `general` → `general-uploads`.
- `validateCloudinaryConfig()`: Verifies required envs and preset presence.

## Usage Examples
Pick and upload (profile):
```ts
import * as ImagePicker from 'expo-image-picker';
import { uploadToCloudinary, getUrl } from '@/utils/cloudinary';
import { getCloudinaryConfigForType } from '@/config/cloudinary';

const handleProfilePhotoUpdate = async () => {
	const result = await ImagePicker.launchImageLibraryAsync({
		mediaTypes: ImagePicker.MediaTypeOptions.Images,
		allowsEditing: true,
		aspect: [1, 1],
		quality: 0.8,
	});
	if (result.canceled) return;

	const config = getCloudinaryConfigForType('profile');
	const url = await uploadToCloudinary(result.assets[0].uri, config, {
		useFilename: true,
		uniqueFilename: true,
		tags: ['profile', 'avatar'],
		context: { userId: '12345', uploadedBy: 'mobile' },
	});

	const publicId = url.split('/').pop()?.split('.')[0] ?? '';
	const thumbUrl = getUrl(publicId, config, {
		width: 150,
		height: 150,
		crop: 'fill',
		gravity: 'face',
		quality: 'auto',
	});
};
```

Generate variants:
```ts
const original = getUrl(publicId, config);
const thumb = getUrl(publicId, config, { width: 150, height: 150, crop: 'fill' });
const large = getUrl(publicId, config, { width: 800, quality: 'auto' });
```

## Common Pitfalls Fixed
- Missing `upload_preset`: ensure `EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET` is set and validated.
- Deprecated `folder`: use `asset_folder` when supported; otherwise organize via preset folder.
- URL structure: delivery URLs built via `getUrl` follow Cloudinary standards.
- Over-applying transformations: skip on unsigned upload; apply on delivery.

## Verification
Run config validation:
```ts
import { validateCloudinaryConfig } from '@/config/cloudinary';
const validation = validateCloudinaryConfig();
console.log(validation.isValid ? '✅ Cloudinary OK' : `❌ ${validation.error}`);
```

## Dependencies
- `expo-image-picker`: `npx expo install expo-image-picker`

## Debugging Tips
- Log preset usage on upload calls; confirm envs loaded via `process.env`.
- If uploads fail, test direct API call and check account limits.
- For different asset types, create separate unsigned presets (e.g., `profile_unsigned`, `posts_unsigned`).

