## Step for create apk of react js application not react native.
### .\gradlew.bat assembleDebug <--generate build
npm run build   ,npx cap sync android,cd android,.\gradlew.bat assembleDebug
STEP 1 — Go to MyMobileApp

Open VS Code terminal.

If you're currently somewhere else, run:

cd D:\Projects\react_app\MyMobileApp

Your terminal should show:

PS D:\Projects\react_app\MyMobileApp>
🟢 At this location run:
npm run build

Wait until you see:

✓ built
STEP 2 — Sync React → Android

Stay in the same location.

You should still see:

PS D:\Projects\react_app\MyMobileApp>

Run:

npx cap sync android

You should see something like:

√ Copying web assets...
√ Updating Android plugins...
[info] Sync finished
STEP 3 — Go inside Android

Now run:

cd android

Your terminal changes from:

PS D:\Projects\react_app\MyMobileApp>

to:

PS D:\Projects\react_app\MyMobileApp\android>
🟢 Now run:
.\gradlew.bat assembleDebug

Wait for:

BUILD SUCCESSFUL
STEP 4 — Your new APK

Your updated APK will be here:

D:\Projects\react_app\MyMobileApp\android\app\build\outputs\apk\debug\app-debug.apk

Every time you run assembleDebug, this APK gets updated.

📱 If you want to install it on your phone

If your phone is connected through USB and you've already enabled USB debugging:

You're currently here:
PS D:\Projects\react_app\MyMobileApp\android>

Run:

adb devices

You should see your phone:

List of devices attached
XXXXXXXX    device

Then install the updated APK:

adb install -r app\build\outputs\apk\debug\app-debug.apk

The -r means replace/update the existing app.

🧠 Your complete workflow
Starting point
PS D:\Projects\react_app\MyMobileApp>

Run:

npm run build

⬇️

npx cap sync android

⬇️

cd android

Now:

PS D:\Projects\react_app\MyMobileApp\android>

Run:

.\gradlew.bat assembleDebug

⬇️

BUILD SUCCESSFUL

⬇️

APK:

android/app/build/outputs/apk/debug/app-debug.apk

⬇️

Optional direct installation:



# PART 1 — Install the required software

 * You already have VS Code, so we need these things:

Required
1. Node.js
2. VS Code — you already have it
3. Java JDK
4. Android Command Line Tools
5. Android SDK
6. Capacitor — installed through npm

# PART 2 — Check Node.js
 1. Terminal → New Terminal and run
 2. node -v
 3. npm -v
   example show like that
   v24.x.x
   11.x.x

# After installing, restart VS Code.
# PART 3 — Create your project folder (run)
 1. npm create vite@latest MyMobileApp
 2. Select a framework:React
 3. Select a variant:JavaScript
 4. cd MyMobileApp
 5. npm install

# PART 4 — Open the project in VS Code
 1. code . 
 MyMobileApp
│
├── node_modules
├── public
├── src
│   ├── assets
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package-lock.json
├── package.json
└── vite.config.js
-->This is your normal React project.

# PART 5 — Test your React application
 1. run --> npm run dev
 2. open in chrome Local: http://localhost:5173/
 Now :
 Important
 -->  At this stage, don't worry about Android.
 -->  Build your React application normally.
 For example:
 src
│
├── components
│   ├── Button.jsx
│   ├── Navbar.jsx
│   └── DeviceCard.jsx
│
├── pages
│   ├── Login.jsx
│   └── Dashboard.jsx
│
├── services
│   └── api.js
│
├── App.jsx
└── main.jsx

# PART 6 — Install Capacitor
 1. Once your React application is working, stop the dev server: Ctrl + C
 2. Now, inside:MyMobileApp
 3. run:npm install @capacitor/core , then -->npm install -D @capacitor/cli

# PART 7 — Initialize Capacitor

PART 8 — Check your project

After npx cap init, you'll see an additional file:

MyMobileApp
│
├── node_modules
├── public
├── src
│
├── capacitor.config.ts
├── index.html
├── package.json
└── vite.config.js

Open:

capacitor.config.ts

You want:

import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.ujjawal.mymobileapp',
  appName: 'My Mobile App',
  webDir: 'dist'
};

export default config;

The important part is:

webDir: 'dist'

Why?

Because:

npm run build

creates:

dist/

and Capacitor will take that web application and put it into the Android application.

PART 9 — Install Android support in Capacitor

Run:

npm install @capacitor/android

Then:

npx cap add android

Now look at your VS Code Explorer.

You'll have:

MyMobileApp
│
├── android          ← NEW
├── node_modules
├── public
├── src
│
├── capacitor.config.ts
├── index.html
├── package.json
└── vite.config.js

The android folder is created automatically.

Don't manually create the android folder.

Capacitor creates it for you.

PART 10 — Now Android build tools

This is the part that is different from normal React development.

You said:

I don't want Android Studio.

That's fine.

But an APK is an Android binary, so your computer still needs Android's SDK/build tools.

We will install them without Android Studio.

PART 11 — Install Java

First check whether Java is already installed.

In VS Code terminal:

java -version

If you get something like:

java version "21..."

you're good.

If you get:

'java' is not recognized...

you need to install a JDK.

For the Android/Gradle environment, use a supported JDK such as JDK 21.

After installing, restart VS Code and check:

java -version
PART 12 — Download Android Command Line Tools

Go to Google's official Android developer page:

Android command-line tools

Find:

Command line tools only

Download the Windows version.

It will be a ZIP file.

Something similar to:

commandlinetools-win-xxxxx_latest.zip
PART 13 — Create Android folder

Now create this folder in Windows:

C:\Android

Inside it create:

C:\Android\cmdline-tools

Then:

C:\Android\cmdline-tools\latest

Extract the downloaded command-line tools there.

You should end up with:

C:\Android
│
└── cmdline-tools
    │
    └── latest
        │
        ├── bin
        ├── lib
        ├── NOTICE.txt
        └── source.properties

Be careful here.

You don't want:

C:\Android\cmdline-tools\latest\cmdline-tools\bin

You want:

C:\Android\cmdline-tools\latest\bin
PART 14 — Add Android environment variables

In Windows search, type:

Environment Variables

Open:

Edit the system environment variables

Then:

Environment Variables

Under User variables, create:

Variable 1

Name:

ANDROID_HOME

Value:

C:\Android

Then edit your Path.

Add:

C:\Android\cmdline-tools\latest\bin

Add:

C:\Android\platform-tools

You can also add:

C:\Android\build-tools

Then click OK.

PART 15 — Restart VS Code

This is important.

Close VS Code completely.

Open VS Code again.

Open your project:

MyMobileApp

Open a new terminal.

Check:

sdkmanager --version

If you get a version, good.

Then:

adb --version

If you get a version, good.

PART 16 — Install Android SDK

Now use:

sdkmanager "platform-tools"

Then install an Android platform:

sdkmanager "platforms;android-35"

And build tools:

sdkmanager "build-tools;35.0.0"

Then:

sdkmanager --licenses

It will ask:

Accept? (y/N)

Enter:

y

for the licenses.

PART 17 — Verify Android

Run:

adb --version

You should see something like:

Android Debug Bridge version ...

Then:

sdkmanager --list

If this works, your Android command-line environment is basically ready.

PART 18 — Build your React application

Now go back to your project:

MyMobileApp

Run:

npm run build

Vite will create:

dist

Your project now looks like:

MyMobileApp
│
├── android
├── dist              ← React production build
├── node_modules
├── public
├── src
│
├── capacitor.config.ts
├── package.json
└── vite.config.js
PART 19 — Sync React with Android

Now run:

npx cap sync android

This is very important.

It basically says:

Take my latest React application and synchronize it with the Android project.

So:

React source
     ↓
npm run build
     ↓
dist/
     ↓
npx cap sync android
     ↓
Android project
PART 20 — Build the APK

Now:

cd android

Since you're on Windows:

.\gradlew.bat assembleDebug

Wait.

You should eventually see:

BUILD SUCCESSFUL

🎉

Your APK has been created.

PART 21 — Where is the APK?

Go to:

MyMobileApp
└── android
    └── app
        └── build
            └── outputs
                └── apk
                    └── debug
                        └── app-debug.apk

That:

app-debug.apk

is your Android application.

PART 22 — Put APK on your phone

You can simply copy:

app-debug.apk

to your Android phone.

For example:

Computer
   ↓
USB cable
   ↓
Phone
   ↓
Downloads
   ↓
app-debug.apk

Tap the APK on the phone.

Android will ask for permission to install from that source if necessary.

Allow it.

Then install.

Now you'll have:

📱 My Mobile App

on your phone.

PART 23 — You can also install directly from VS Code terminal

Instead of manually copying the APK, connect your Android phone using USB.

Enable:

Settings
   ↓
Developer Options
   ↓
USB Debugging

Then connect the phone.

Run:

adb devices

You should get:

List of devices attached

XXXXXXXXXXXX    device

Then install:

adb install android/app/build/outputs/apk/debug/app-debug.apk

Your application will be installed directly on the phone.

PART 24 — Your daily workflow

This is the most important thing.

You don't have to repeat the entire setup every time.

After everything is installed, your workflow is:

Normal React development
npm run dev

Then:

Chrome
   ↓
http://localhost:5173

You develop normally.

When you want a new APK

First:

npm run build

Then:

npx cap sync android

Then:

cd android

Then:

.\gradlew.bat assembleDebug

Your new APK:

android/app/build/outputs/apk/debug/app-debug.apk
PART 25 — If you change React code

Suppose you change:

src/App.jsx

Then you do not need to recreate Capacitor.

Just:

npm run build
npx cap sync android
cd android
.\gradlew.bat assembleDebug

That's all.

PART 26 — Very important: localhost

There's one major thing you need to understand if your React app communicates with your Node.js backend.

Suppose you have:

axios.get("http://localhost:5000/api/devices");

When running React in Chrome on your computer:

Chrome
   ↓
React
   ↓
localhost:5000
   ↓
Your Node.js server

That works.

But when the same application runs on your phone:

📱 Phone
   ↓
React APK
   ↓
localhost:5000

localhost means the phone itself.

It does NOT mean your computer.

For local testing, you'd normally use your computer's LAN IP, for example:

axios.get("http://192.168.1.10:5000/api/devices");

with the phone and computer on the same network.

For production, preferably:

axios.get("https://api.yourdomain.com/api/devices");
PART 27 — Your final project structure

After everything is done, your project will look approximately like:

MyMobileApp/
│
├── android/
│   ├── app/
│   ├── gradle/
│   ├── build.gradle
│   └── ...
│
├── node_modules/
│
├── public/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   └── main.jsx
│
├── dist/
│
├── capacitor.config.ts
├── package.json
├── package-lock.json
└── vite.config.js
The whole process in one picture
                    STEP 1
                Install Node.js
                       │
                       ▼
                    STEP 2
              Create React + Vite
                       │
                       ▼
                    STEP 3
                  npm install
                       │
                       ▼
                    STEP 4
                 npm run dev
                       │
                       ▼
                    Chrome
              localhost:5173
                       │
                       │
                 Build your app
                       │
                       ▼
                    STEP 5
             Install Capacitor
                       │
                       ▼
                    STEP 6
               npx cap init
                       │
                       ▼
                    STEP 7
          npm install @capacitor/android
                       │
                       ▼
              npx cap add android
                       │
                       ▼
                    STEP 8
          Install Android CLI tools
                       │
                       ▼
                    STEP 9
             Install Android SDK
                       │
                       ▼
                   STEP 10
                npm run build
                       │
                       ▼
                  dist/
                       │
                       ▼
                   STEP 11
             npx cap sync android
                       │
                       ▼
                   STEP 12
            cd android
                       │
                       ▼
            .\gradlew.bat
             assembleDebug
                       │
                       ▼
                 app-debug.apk
                       │
                       ▼
                  📱 PHONE
The key point

You are not converting React.js into React Native.

You're doing this:

React.js
   +
Vite
   +
Capacitor
   +
Android SDK/Build Tools
   =
Android APK

Your development environment remains VS Code. Chrome remains your normal browser for web development. Capacitor simply provides the bridge/container that packages your existing web application as an Android app.

And importantly, Android Studio is not part of this workflow. You need the Android SDK/build tools, but you can install and use them from the command line.