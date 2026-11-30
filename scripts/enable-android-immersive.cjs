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
if (!source.includes('SYSTEM_UI_FLAG_IMMERSIVE_STICKY')) {
  if (!source.includes('import android.view.View;')) {
    source = source.replace(
      'import com.getcapacitor.BridgeActivity;',
      'import com.getcapacitor.BridgeActivity;\\nimport android.view.View;'
    );
  }
  const classDeclaration = 'public class MainActivity extends BridgeActivity {';
  if (!source.includes(classDeclaration)) {
    console.error('MainActivity.java no tiene la estructura esperada; no se modificó.');
    process.exit(1);
  }
  source = source.replace(classDeclaration, classDeclaration + `
    private void enableImmersiveMode() {
        getWindow().getDecorView().setSystemUiVisibility(
            View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
            | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
            | View.SYSTEM_UI_FLAG_FULLSCREEN
        );
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) enableImmersiveMode();
    }
`);
  fs.writeFileSync(file, source, 'utf8');
}
console.log('Modo inmersivo Android verificado en ' + file);
