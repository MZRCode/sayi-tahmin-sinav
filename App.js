import { Animated, Easing, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useEffect, useRef, useState } from 'react';

const MIN_NUMBER = 0;
const MAX_NUMBER = 19;
const MAX_ATTEMPTS = 3;

function createRandomNumber() {
  return Math.floor(Math.random() * (MAX_NUMBER - MIN_NUMBER + 1)) + MIN_NUMBER;
}

function renderLives(attemptsLeft) {
  return Array.from({ length: attemptsLeft }, (_, index) => (
    <FontAwesome key={`life-${index}`} name="heart" size={18} color="#ef4444" />
  ));
}

const CELEBRATION_PARTICLES = [
  { x: -170, y: 690, delay: 0, color: '#f97316', rotate: '60deg' },
  { x: -140, y: 660, delay: 50, color: '#14b8a6', rotate: '110deg' },
  { x: -115, y: 720, delay: 90, color: '#ef4444', rotate: '135deg' },
  { x: -90, y: 650, delay: 130, color: '#fb7185', rotate: '260deg' },
  { x: -70, y: 700, delay: 170, color: '#eab308', rotate: '210deg' },
  { x: -48, y: 670, delay: 210, color: '#2dd4bf', rotate: '80deg' },
  { x: -24, y: 740, delay: 250, color: '#22c55e', rotate: '90deg' },
  { x: -8, y: 620, delay: 60, color: '#38bdf8', rotate: '140deg' },
  { x: 14, y: 760, delay: 120, color: '#06b6d4', rotate: '160deg' },
  { x: 34, y: 680, delay: 160, color: '#f59e0b', rotate: '230deg' },
  { x: 58, y: 730, delay: 200, color: '#8b5cf6', rotate: '240deg' },
  { x: 82, y: 650, delay: 240, color: '#a78bfa', rotate: '300deg' },
  { x: 108, y: 700, delay: 280, color: '#ec4899', rotate: '300deg' },
  { x: 134, y: 640, delay: 320, color: '#f43f5e', rotate: '20deg' },
  { x: 160, y: 690, delay: 360, color: '#10b981', rotate: '125deg' },
  { x: -150, y: 600, delay: 100, color: '#fde047', rotate: '45deg' },
  { x: 150, y: 610, delay: 150, color: '#60a5fa', rotate: '200deg' },
  { x: -100, y: 760, delay: 220, color: '#fb7185', rotate: '320deg' },
  { x: 100, y: 770, delay: 260, color: '#34d399', rotate: '100deg' },
];

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [secretNumber, setSecretNumber] = useState(createRandomNumber);
  const [guess, setGuess] = useState('');
  const [attemptsLeft, setAttemptsLeft] = useState(MAX_ATTEMPTS);
  const [message, setMessage] = useState(
    `${MIN_NUMBER}-${MAX_NUMBER} arasında bir sayı tuttum.\nSayıyı tahmin etmeye çalış!`
  );
  const [gameOver, setGameOver] = useState(false);
  const [showWinBurst, setShowWinBurst] = useState(false);
  const fallAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const burstTimeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (burstTimeoutRef.current) clearTimeout(burstTimeoutRef.current);
    };
  }, []);

  function triggerWinBurst() {
    if (burstTimeoutRef.current) clearTimeout(burstTimeoutRef.current);

    fallAnim.setValue(0);
    fadeAnim.setValue(0);
    setShowWinBurst(true);

    Animated.parallel([
      Animated.timing(fallAnim, {
        toValue: 1,
        duration: 1900,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 180,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.delay(1200),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 260,
          easing: Easing.in(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    ]).start(() => {
      setShowWinBurst(false);
    });

    burstTimeoutRef.current = setTimeout(() => {
      setShowWinBurst(false);
    }, 2000);
  }

  function resetGame() {
    setSecretNumber(createRandomNumber());
    setGuess('');
    setAttemptsLeft(MAX_ATTEMPTS);
    setMessage(`Yeni oyun başladı!\n${MIN_NUMBER}-${MAX_NUMBER} arasında bir sayı tuttum.`);
    setGameOver(false);
    setShowWinBurst(false);

    fallAnim.setValue(0);
    fadeAnim.setValue(0);
  }

  function handleGuess() {
    const parsedGuess = Number(guess);

    if (guess.trim() === '' || Number.isNaN(parsedGuess)) {
      setMessage('Lütfen geçerli bir sayı gir.');

      return;
    };

    if (parsedGuess < MIN_NUMBER || parsedGuess > MAX_NUMBER) {
      setMessage(`Sadece ${MIN_NUMBER}-${MAX_NUMBER} arasında bir sayı girebilirsin.`);

      return;
    };

    if (parsedGuess === secretNumber) {
      setMessage(`Tebrikler, kazandın!\nDoğru sayıyı buldun: ${secretNumber}`);
      setGameOver(true);
      triggerWinBurst();

      return;
    };

    const remainingAttempts = attemptsLeft - 1;
    setAttemptsLeft(remainingAttempts);

    if (remainingAttempts === 0) {
      setMessage(`Hakkın bitti. Tutulan sayı: ${secretNumber}`);
      setGameOver(true);

      return;
    };

    setMessage(parsedGuess < secretNumber ? `Daha büyük bir sayı dene.` : `Daha küçük bir sayı dene.`);
    setGuess('');
  }

  if (showIntro) {
    return (
      <SafeAreaView style={styles.introContainer}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.introCard}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>0 - 19</Text>
            </View>

            <Text style={styles.introTitle}>Sayı Avcısı</Text>
            <Text style={styles.introSubtitle}>
              Akıllı cihazın tuttugu sayıyı 3 hakta bul. Her tahminde doğru yöne yaklaş.
            </Text>

            <View style={styles.rulesBox}>
              <Text style={styles.rulesTitle}>Oyun Kuralları</Text>
              <Text style={styles.ruleText}>0 ile 19 arasinda bir sayı tutulur.</Text>
              <Text style={styles.ruleText}>Toplam 3 tahmin hakkın vardır.</Text>
              <Text style={styles.ruleText}>Her yanlış tahminde yönlendirme ipucu alırsın.</Text>
            </View>

            <TouchableOpacity style={styles.startButton} onPress={() => setShowIntro(false)}>
              <Text style={styles.startButtonText}>Oyuna Başla</Text>
            </TouchableOpacity>

            <View style={styles.introDivider} />

            <View style={styles.creditBox}>
              <Text style={styles.creditLabel}>Hazırlayan</Text>
              <Text style={styles.creditName}>MZRDev</Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <View style={styles.headerRow}>
            <View style={styles.titleBlock}>
              <Text style={styles.eyebrow}>MINI GAME</Text>
              <Text style={styles.title}>Rastgele Sayı Oyunu</Text>
              <Text style={styles.subtitle}>3 hakkın var. Sayıyı bulabilir misin?</Text>
            </View>
          </View>

          <TextInput
            style={styles.input}
            value={guess}
            onChangeText={setGuess}
            keyboardType="number-pad"
            placeholder="Tahminini yaz"
            editable={!gameOver}
            maxLength={2}
          />

          <TouchableOpacity
            style={[styles.button, gameOver && styles.buttonDisabled]}
            onPress={handleGuess}
            disabled={gameOver}
          >
            <Text style={styles.buttonText}>Tahmin Et</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={resetGame}>
            <Text style={styles.secondaryButtonText}>Yeniden Başlat</Text>
          </TouchableOpacity>

          <View style={styles.infoBox}>
            <Text style={styles.infoText}>{message}</Text>
          </View>

          <View style={styles.footerCredit}>
            <Text style={styles.footerCreditLabel}>Kalan Can</Text>
            <View style={styles.footerLivesRow}>{renderLives(attemptsLeft)}</View>
          </View>
        </View>
        {showWinBurst ? (
          <View pointerEvents="none" style={styles.winOverlay}>
            {CELEBRATION_PARTICLES.map((particle, index) => (
              <Animated.View
                key={`particle-${index}`}
                style={[
                  styles.burstParticle,
                  {
                    backgroundColor: particle.color,
                    opacity: fadeAnim,
                    transform: [
                      {
                        translateY: fallAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [-60, particle.y],
                        }),
                      },
                      {
                        translateX: fallAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0, particle.x],
                        }),
                      },
                      {
                        rotate: fallAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: ['0deg', particle.rotate],
                        }),
                      },
                    ],
                  },
                ]}
              />
            ))}
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 24,
  },
  introContainer: {
    flex: 1,
    backgroundColor: '#e0f2fe',
    padding: 24,
  },
  introCard: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 28,
    padding: 28,
    borderWidth: 1,
    borderColor: '#dbeafe',
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#ccfbf1',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  badgeText: {
    color: '#0f766e',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1,
  },
  introTitle: {
    marginTop: 22,
    fontSize: 34,
    fontWeight: '800',
    color: '#0f172a',
  },
  introSubtitle: {
    marginTop: 12,
    fontSize: 17,
    lineHeight: 25,
    color: '#475569',
  },
  rulesBox: {
    marginTop: 24,
    borderRadius: 20,
    backgroundColor: '#f0fdfa',
    padding: 18,
  },
  rulesTitle: {
    color: '#155e75',
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 10,
  },
  ruleText: {
    color: '#334155',
    fontSize: 15,
    lineHeight: 22,
    marginTop: 4,
  },
  startButton: {
    marginTop: 24,
    borderRadius: 18,
    backgroundColor: '#0284c7',
    paddingVertical: 16,
  },
  startButtonText: {
    textAlign: 'center',
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '800',
  },
  creditBox: {
    marginTop: 22,
    alignItems: 'center',
  },
  introDivider: {
    marginTop: 18,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  creditLabel: {
    color: '#64748b',
    fontSize: 13,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  creditName: {
    marginTop: 6,
    color: '#0f172a',
    fontSize: 20,
    fontWeight: '700',
  },
  container: {
    flex: 1,
    backgroundColor: '#e0f2fe',
    padding: 24,
  },
  card: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 26,
    padding: 24,
    borderWidth: 1,
    borderColor: '#dbeafe',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 16,
  },
  titleBlock: {
    flex: 1,
    minWidth: 0,
    paddingRight: 4,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
    color: '#0f766e',
  },
  title: {
    marginTop: 6,
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
    flexShrink: 1,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    color: '#4b5563',
    flexShrink: 1,
  },
  scoreBubble: {
    minWidth: 116,
    borderRadius: 18,
    backgroundColor: '#0f172a',
    paddingVertical: 12,
    paddingHorizontal: 14,
    alignItems: 'center',
  },
  scoreLabel: {
    color: '#93c5fd',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  livesRow: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    minHeight: 22,
  },
  footerLivesRow: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    minHeight: 22,
  },
  input: {
    marginTop: 24,
    borderWidth: 2,
    borderColor: '#bae6fd',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 18,
    color: '#111827',
    backgroundColor: '#f8fafc',
    textAlign: 'center',
  },
  button: {
    marginTop: 16,
    borderRadius: 16,
    backgroundColor: '#0284c7',
    paddingVertical: 14,
  },
  buttonDisabled: {
    backgroundColor: '#94a3b8',
  },
  buttonText: {
    textAlign: 'center',
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    marginTop: 12,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#0284c7',
    paddingVertical: 14,
  },
  secondaryButtonText: {
    textAlign: 'center',
    color: '#0369a1',
    fontSize: 16,
    fontWeight: '700',
  },
  infoBox: {
    marginTop: 24,
    borderRadius: 18,
    backgroundColor: '#f0fdfa',
    padding: 18,
  },
  infoText: {
    fontSize: 16,
    lineHeight: 22,
    color: '#155e75',
    textAlign: 'center',
  },
  attemptsText: {
    marginTop: 12,
    fontSize: 15,
    fontWeight: '600',
    color: '#0f172a',
    textAlign: 'center',
  },
  footerCredit: {
    marginTop: 18,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    alignItems: 'center',
  },
  footerCreditLabel: {
    color: '#64748b',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  winOverlay: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  burstParticle: {
    position: 'absolute',
    top: 72,
    left: '50%',
    marginLeft: -4,
    width: 8,
    height: 18,
    borderRadius: 4,
  },
});