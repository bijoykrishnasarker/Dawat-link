import { Alert, Platform } from 'react-native';

export function pickPhoto(onPicked: (dataUrl: string) => void) {
  if (Platform.OS === 'web' && typeof document !== 'undefined') {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/png,image/jpeg,image/webp';
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') onPicked(reader.result);
      };
      reader.readAsDataURL(file);
    };
    input.click();
    return;
  }
  Alert.alert('Upload Photo', 'Select a photo from your phone gallery.');
}
