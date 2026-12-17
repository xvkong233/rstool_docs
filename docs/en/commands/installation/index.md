# Install and connect RSTool 2.0

<span id="rstool-2-0-preview"></span>
<span id="requirements"></span>

**Requirements** — 64-bit Windows with **Rhino 8 (SR20 or later)** or **Rhino 9** installed.

::: warning Close Rhino and all its background processes before installing or updating
Save your work and close all Rhino windows. Press `Ctrl + Shift + Esc` to open Task Manager. Under **Details**, look for **Rhino.exe**. If any entries remain, make sure your work is saved, then right-click each one and select **End task**.
:::

<span id="install-the-complete-preview-package"></span>
<span id="install-the-client-and-plug-in"></span>

## 1. Download the installer

Sign in to your [RSTool Personal Overview](https://user.rstoolarchi.com/app/personal/overview). In the **RsTool App** row, click **Download latest version**.

<ClientShot file="installation-download.png" alt="Personal Overview with the download button highlighted in red on the right of the RsTool App row" caption="Click the button outlined in red to download the latest installer." />

## 2. Install RSTool

Once Rhino has closed completely, double-click the installer and follow the prompts. An **RSTool** shortcut will appear on your desktop.

## 3. Open Rhino

Start Rhino as usual. **The RSTool toolbar loads automatically**, as shown below.

<ClientShot file="installation-toolbar.png" alt="Rhino 9 with the RSTool toolbar and the RSTool 2.0_Compact tab" caption="The full RSTool toolbar is at the top right. The compact toolbar appears below it." />

<span id="sign-in-authorize-the-device-and-connect"></span>

## Connect the client

Double-click the **RSTool** desktop shortcut and sign in. Select your Rhino file at the top right of the app to start using the [client tools](/en/client/).

::: details Missing toolbar, connection trouble, or license issues?
- **Missing toolbar** — If you hid the toolbar, run [`rsToolStart`](../rsToolStart) in Rhino to show it again. If Rhino does not recognize the command, check your Rhino version, close Rhino completely, and reinstall RSTool.
- **Cannot connect or find your file** — Open the file in Rhino, run [`rs2Connect`](../rs2Connect), then refresh the app and select the file. Run [`rs2Status`](../rs2Status) in Rhino to check the connection.
- **License not active** — In the app, open **Account & licenses → Product licenses**. Follow the prompts to bind this device or refresh the license.
:::

::: details Installing RSTool 1.x? Show instructions for earlier versions

**Baidu Netdisk** — Download the `.yak` file from [Baidu Netdisk](https://pan.baidu.com/s/5c6yJvAa5wCCh81eEZRsGRg), drag it into Rhino, and follow the prompts.

**Package Manager** — Run `PackageManager` in Rhino, search for `rstool` on the **Online** tab, select **RSTool**, and click **Install**. Save your work before restarting Rhino if prompted.

![Search for and install RSTool in Rhino Package Manager](../../../assets/installation/rstool-package-manager.png)

**No results?** Check that Rhino can access the internet. In Windows Firewall, look under **Outbound Rules** for rules that block Rhino. Record the original settings before changing only the rules that explicitly block Rhino. Keep the firewall enabled.

![Check Rhino outbound rules in Windows 11 Firewall](../../../assets/installation/windows-firewall-outbound-rules.png)

If you use a proxy or VPN, allow direct connections to the Rhino and McNeel websites, licensing services, and package servers to avoid download or license issues. See [this configuration example](https://zhuanlan.zhihu.com/p/595993046).

:::
