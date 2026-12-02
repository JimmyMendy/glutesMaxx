import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Linking, Platform, StyleSheet, Text, View } from 'react-native';

import { PoseGuide, SampleFigure } from '@/components/graphics';
import { AppText, PrimaryButton, SecondaryButton, StepScreen } from '@/components/ui';
import { Fonts, Radius, Spacing } from '@/constants/theme';
import { useAnswers } from '@/features/onboarding/answers';
import { useTheme } from '@/hooks/use-theme';

type View_ = 'back' | 'side';

/** One scan photo: back (step 1 of 2) or side (step 2 of 2). */
export default function Capture() {
  const c = useTheme();
  const params = useLocalSearchParams<{ view: string }>();
  const view: View_ = params.view === 'side' ? 'side' : 'back';
  const { answers, update } = useAnswers();
  const [denied, setDenied] = useState(false);
  const photo = answers.photos[view];

  const save = (uri: string) => update({ photos: { ...answers.photos, [view]: uri } });

  const takePhoto = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) {
      setDenied(true);
      return;
    }
    const res = await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 0.8 });
    if (!res.canceled) save(res.assets[0].uri);
  };

  const pickPhoto = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8 });
    if (!res.canceled) save(res.assets[0].uri);
  };

  const next = () => {
    if (view === 'back') router.push({ pathname: '/onboarding/capture', params: { view: 'side' } });
    else router.push('/onboarding/analyzing');
  };

  return (
    <StepScreen
      onBack={() => router.back()}
      footer={
        photo ? (
          <>
            <PrimaryButton label="Use this photo" onPress={next} />
            <SecondaryButton label="Retake" onPress={() => update({ photos: { ...answers.photos, [view]: undefined } })} />
          </>
        ) : (
          <>
            <PrimaryButton label="Take photo" onPress={takePhoto} />
            <SecondaryButton label="Choose from photos" onPress={pickPhoto} />
            {__DEV__ ? <SecondaryButton label="Use a sample photo (development only)" onPress={() => save('sample')} /> : null}
          </>
        )
      }>
      <AppText variant="title" style={{ fontSize: 26, lineHeight: 30 }}>
        {view === 'back' ? 'Photo 1 of 2: from behind' : 'Photo 2 of 2: from the side'}
      </AppText>
      <AppText variant="secondary">
        {view === 'back'
          ? 'Stand with feet hip-width apart and line up with the outline.'
          : 'Turn to your left and stand tall. This shows projection.'}
      </AppText>
      <View style={[styles.frame, { backgroundColor: c.surface, borderColor: c.line }]}>
        {photo === 'sample' ? (
          <SampleFigure view={view} />
        ) : photo ? (
          <Image source={{ uri: photo }} style={StyleSheet.absoluteFill} contentFit="cover" accessibilityLabel={`Your ${view} photo`} />
        ) : (
          <PoseGuide view={view} />
        )}
        <View style={[styles.tag, { backgroundColor: c.background }]}>
          <Text style={{ color: c.text, fontFamily: Fonts.semibold, fontSize: 14 }}>
            {photo ? 'Looks good' : view === 'back' ? 'Back view' : 'Side view'}
          </Text>
        </View>
      </View>
      {denied ? (
        <View style={[styles.notice, { borderColor: c.accent }]}>
          <AppText>
            Camera access is off. You can turn it on in Settings, or choose a photo you've already taken.
          </AppText>
          {Platform.OS !== 'web' ? <SecondaryButton label="Open Settings" onPress={() => Linking.openSettings()} /> : null}
        </View>
      ) : null}
    </StepScreen>
  );
}

const styles = StyleSheet.create({
  frame: { aspectRatio: 3 / 4, borderRadius: 26, borderWidth: 1.5, overflow: 'hidden', marginTop: Spacing.sm },
  tag: { position: 'absolute', left: 12, top: 12, borderRadius: Radius.pill, paddingHorizontal: 12, paddingVertical: 6 },
  notice: { borderWidth: 1.5, borderRadius: Radius.card, padding: Spacing.lg, gap: Spacing.md },
});
