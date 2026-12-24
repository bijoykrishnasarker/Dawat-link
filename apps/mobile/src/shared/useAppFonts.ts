import { useEffect } from 'react';
import { useFonts } from 'expo-font';
import { Galada_400Regular } from '@expo-google-fonts/galada';
import { Figtree_400Regular, Figtree_500Medium, Figtree_600SemiBold, Figtree_700Bold } from '@expo-google-fonts/figtree';
import { AnekBangla_400Regular, AnekBangla_500Medium, AnekBangla_600SemiBold, AnekBangla_700Bold } from '@expo-google-fonts/anek-bangla';
import { CormorantGaramond_500Medium_Italic, CormorantGaramond_600SemiBold_Italic } from '@expo-google-fonts/cormorant-garamond';
import { TiroBangla_400Regular } from '@expo-google-fonts/tiro-bangla';

/** True once screens can render; system fonts are used if loading fails. */
export function useAppFonts(): boolean {
  const [isLoaded, error] = useFonts({
    Figtree_400Regular,
    Figtree_500Medium,
    Figtree_600SemiBold,
    Figtree_700Bold,
    AnekBangla_400Regular,
    AnekBangla_500Medium,
    AnekBangla_600SemiBold,
    AnekBangla_700Bold,
    CormorantGaramond_500Medium_Italic,
    CormorantGaramond_600SemiBold_Italic,
    TiroBangla_400Regular,
    Galada_400Regular,
  });

  useEffect(() => {
    if (error) console.warn(`Fonts did not load, using system fonts: ${error.message}`);
  }, [error]);

  return isLoaded || error !== null;
}
