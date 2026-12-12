using System;
using System.Diagnostics;
using System.IO;
using System.Windows.Forms;

class TucanCordLauncher {
    [STAThread]
    static void Main() {
        try {
            string baseDir = AppDomain.CurrentDomain.BaseDirectory;
            string indexPath = Path.Combine(baseDir, "index.html");
            if (!File.Exists(indexPath)) {
                MessageBox.Show("index.html não encontrado na pasta do TucanCord.\n\nPasta: " + baseDir, "TucanCord", MessageBoxButtons.OK, MessageBoxIcon.Error);
                return;
            }

            string url = new Uri(indexPath).AbsoluteUri;
            string edge1 = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), "Microsoft\\Edge\\Application\\msedge.exe");
            string edge2 = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), "Microsoft\\Edge\\Application\\msedge.exe");
            string chrome1 = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), "Google\\Chrome\\Application\\chrome.exe");
            string chrome2 = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), "Google\\Chrome\\Application\\chrome.exe");

            string browser = null;
            if (File.Exists(edge1)) browser = edge1;
            else if (File.Exists(edge2)) browser = edge2;
            else if (File.Exists(chrome1)) browser = chrome1;
            else if (File.Exists(chrome2)) browser = chrome2;

            if (browser != null) {
                ProcessStartInfo psi = new ProcessStartInfo();
                psi.FileName = browser;
                psi.Arguments = "--app=\"" + url + "\" --user-data-dir=\"" + Path.Combine(Path.GetTempPath(), "TucanCordProfile") + "\" --no-first-run --no-default-browser-check";
                psi.UseShellExecute = false;
                Process.Start(psi);
            } else {
                Process.Start(new ProcessStartInfo(url) { UseShellExecute = true });
            }
        } catch (Exception ex) {
            try {
                string baseDir = AppDomain.CurrentDomain.BaseDirectory;
                string indexPath = Path.Combine(baseDir, "index.html");
                Process.Start(new ProcessStartInfo(indexPath) { UseShellExecute = true });
            } catch {
                MessageBox.Show("Erro ao abrir o TucanCord: " + ex.Message, "TucanCord", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }
    }
}
