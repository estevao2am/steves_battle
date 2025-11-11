
# Getting Started

## https://github.com/zoontek/react-native-permissions 
## https://reactnative.dev/docs/linking#opensettings
## https://react-native-vision-camera.com/docs/guides#ios 
##  https://react-native-vision-camera.com/docs/guides/taking-photos 
##  https://stackoverflow.com/questions/55664673/require-cycles-are-allowed-but-can-result-in-uninitialized-values-consider-ref.  Required cicle
##   
## 
## 
## 
## 

## 

##  Erros comuns no android
1 unable to load script. make sure you´re either running metro(run npx react-native start) or that your bundle 'index.android.bundle' is packaged correctly for release


solucao : 

adb devices
Se não vires o teu emulador ou dispositivo na lista, corre:

bash
Copiar código
adb kill-server
adb start-server
adb devices
Depois tenta de novo:

bash
Copiar código
npx react-native run-android
🧹 3. Limpa o build anterior e recompila
Caches antigos também causam falhas de instalação.
Corre os seguintes comandos:

bash
Copiar código
cd android
./gradlew clean
cd ..
npx react-native start --reset-cache
npx react-native run-android
🧩 4. Verifica se o Metro está a correr
Abre um terminal separado e executa:

bash
Copiar código
npx react-native start
Deixa-o aberto, e num outro terminal corre:

bash
Copiar código
npx react-native run-android
🧱 5. Confirma permissões e versão do Gradle
Se o erro persistir, tenta correr com logs detalhados:

bash
Copiar código
cd android
./gradlew app:installDebug --stacktrace

