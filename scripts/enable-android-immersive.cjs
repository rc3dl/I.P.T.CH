const fs = require('node:fs');
const path = require('node:path');

const javaRoot = path.join('android', 'app', 'src', 'main', 'java');
if (!fs.existsSync(javaRoot)) {
  console.error('No existe android/app/src/main/java. Ejecuta primero npm run android:init.');
  process.exit(1);
}

const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name === 'MainActivity.java') files.push(full);
  }
}
walk(javaRoot);
if (!files.length) {
  console.error('No se encontró MainActivity.java en el proyecto Android.');
  process.exit(1);
}

const file = files[0];
let source = fs.readFileSync(file, 'utf8');
const imports = [
  'import android.os.Build;',
  'import android.view.View;',
  'import android.view.WindowInsets;',
  'import android.view.WindowInsetsController;'
];
for (const line of imports) {
  if (!source.includes(line)) {
    const packageEnd = source.indexOf(';');
    source = source.slice(0, packageEnd + 1) + '\n\n' + line + source.slice(packageEnd + 1);
  }
}

const classDeclaration = 'public class MainActivity extends BridgeActivity {';
if (!source.includes(classDeclaration)) {
  console.error('MainActivity.java no tiene la estructura esperada; no se modificó.');
  process.exit(1);
}

const methods = `
    private void enableImmersiveMode() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            WindowInsetsController controller = getWindow().getInsetsController();
            if (controller != null) {
                controller.hide(
                    WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars()
                );
                controller.setSystemBarsBehavior(
                    WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
                );
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_FULLSCREEN
            );
        }
    }

    @Override
    public void onCreate(android.os.Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        enableImmersiveMode();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) enableImmersiveMode();
    }
`;

const classStart = source.indexOf(classDeclaration) + classDeclaration.length;
const existingMethod = source.indexOf('    private void enableImmersiveMode()', classStart);
if (existingMethod >= 0) {
  const classEnd = source.lastIndexOf('}');
  source = source.slice(0, existingMethod) + methods + '\n' + source.slice(classEnd);
} else {
  source = source.slice(0, classStart) + methods + source.slice(classStart);
}

fs.writeFileSync(file, source, 'utf8');
console.log('Modo inmersivo de pantalla completa aplicado en ' + file);
