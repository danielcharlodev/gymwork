package com.charlo.treino;

import android.os.Bundle;
import android.graphics.Color;
import androidx.activity.EdgeToEdge;
import androidx.activity.SystemBarStyle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // barras escuras com ícones claros, combinando com o fundo carvão do site
        EdgeToEdge.enable(this, SystemBarStyle.dark(Color.TRANSPARENT), SystemBarStyle.dark(Color.TRANSPARENT));
        // deixa os vídeos dos cards tocarem sozinhos (mudos), como no navegador
        getBridge().getWebView().getSettings().setMediaPlaybackRequiresUserGesture(false);
    }
}
