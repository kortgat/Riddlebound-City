# Play with friends

**Do I have to forward a port?**

- **Everybody in the same house:** no. Nothing to set up, internet is not needed.
- **Over the internet:** yes, one port: **UDP 24710**, from your router to your PC. Your PC's own firewall has to let it in too.
  Only the one who hosts does this. Friends need nothing but the game.
- **No dedicated server is needed** for an evening. *Host game* in the menu is a server. A dedicated one is worth it when the
  game should stay open without you, see part 3.
- **Some internet lines cannot be reached from outside at all.** Step 1 of part 2 tells you in two minutes. Then see part 4.

## 1. Give the game to your friends

Send them the [website](https://kortgat.github.io/Riddlebound-City/). Everybody needs the same version, you too. From 0.13.5 on, the menu offers a newer one by itself. The zip contains
**How to play.txt**, with the warning that Windows shows for games without a paid signature, how to join, the keys, and what to do when
something goes wrong. The files called *Riddlebound-City-server* are only for a dedicated server.

## 2. Host over the internet from your own PC

**Step 1. Can your line be reached?** Open the page of your router and find its internet address (called *WAN IP*, *Internet IP* or
*public IP*, usually on the status page). Then search the web for "what is my IP".

- Both are the same: go on.
- They differ, or the one in the router starts with `10.`, `192.168.`, `172.16.` to `172.31.` or `100.64.` to `100.127.`: your
  provider shares one address between several customers. Forwarding a port cannot work then. Go to part 4.

**Step 2. Give your PC a fixed address at home.** In the router, look for *DHCP reservation*, *static lease* or *always use this
address*, and choose your PC. Otherwise it may get another address one day, and the port leads nowhere.

**Step 3. Forward the port.** The page in the router is called *Port forwarding*, *Virtual server* or *NAT*:

| Field | Value |
|---|---|
| Protocol | **UDP** (not TCP) |
| Outside port and inside port | 24710 |
| Inside address | your PC, for example 192.168.1.20 (it is shown in the corner of the lobby) |

**Step 4. Open the firewall of your PC.**

- CachyOS, Ubuntu and others with *ufw*: `sudo ufw allow 24710/udp`
- Fedora and others with *firewalld*: `sudo firewall-cmd --add-port=24710/udp` (until the next restart)
- Windows: allow the game when Windows asks. That happens the first time you host.

**Step 5. Host.** *Multiplayer > Host game*, choose a game mode, a city, an area and, for a treasure hunt, an objective (none of them for a random city), type a **password**, then *Create game*. The
corner of the lobby must show your address without another number behind it. If it ends in `:24711`, something else already uses the
port, for example a server that is still running. Close that and create the game again.

**Step 6. Invite.** Send your friends your **public address** from step 1 and the password. They type both under
*Multiplayer > Direct connect*. The address in the corner of the lobby is only for people in your house.

**Step 7.** When everybody is there: *Start match*.

**Try it with one friend before the evening.** With most routers you cannot use your own public address from inside your own home, so
trying it alone says nothing; a laptop on the hotspot of your phone does work. Websites that "check a port" mostly test TCP and call
the port closed although everything is fine.

**Good to know**

- Most providers change your public address from time to time. Look it up again before you play. A free dynamic DNS name works as
  well, *Direct connect* accepts names.
- While no game is open, nothing answers on the port. If you do not play for a while, delete the rule in the router and run
  `sudo ufw delete allow 24710/udp`.
- You are the host: when you quit, the game closes for everybody.

## 3. A dedicated server

It is the same game without a screen. Use one when

- the game should stay open while you are away, or friends want to play without you,
- a spare PC should do the work, or
- your own line cannot be reached, and you rent a small machine (part 4).

At home it needs the same port and the same firewall rule as in part 2, for the PC it runs on. It can run on the PC you play on: start it
first, then join it from the list under *Multiplayer*.

**On Linux**

1. Unpack `Riddlebound-City-server-0.19.0-Linux.zip`, open `start-server.sh` in a text editor, and choose a name and a password in the first lines.
2. In that folder: `./start-server.sh`
3. It works when it says `"Riddlebound City with friends" is open on UDP port 24710`. `Ctrl + C` stops it.

**On Windows**

1. Unpack `Riddlebound-City-server-0.19.0-Windows.zip`, open `start-server.bat` with Notepad, and choose a name and a password in the first lines.
2. Double-click it. Allow it when Windows asks about the firewall. Close the window to stop it.

**What kind of match** is decided on the command line, and can be changed in the lobby:

    ./start-server.sh --city "Port Lantern" --area "Gull Wharf" --riddles 3
    ./start-server.sh --teams 2 --players 8

| Option | |
|---|---|
| `--name TEXT`, `--password TEXT` | instead of the ones in the file |
| nothing | another city for every match, with a surprise to find |
| `--random-area` | the same, in one random area instead of the whole city |
| `--city NAME`, `--area NAME` | always this city, or one area of it. With `--area` or `--hide` alone it is Riddle City. With a wrong name it lists the right ones |
| `--riddles 3` to `7`, `--no-hints` | how long and how hard |
| `--easy` | Easy instead of Normal for players who have never chosen a difficulty. Everybody can change their own in the lobby |
| `--difficulty normal` or `easy` | the same for everybody. The first player in the lobby can still change single players. `each`, or left out: everybody chooses |
| `--hide`, `--rounds 0` to `9` | hide and seek in one area instead of a race, and how many rounds; 0 is one for everybody, 3 if left out |
| `--season NAME` | autumn, winter, spring or summer; the season of today if left out |
| `--teams 1` to `5` | players in a team |
| `--players NUMBER` | at most this many, up to 32 |
| `--wait-for NUMBER` | start when at least this many are there and ready, 2 if left out |
| `--port NUMBER` | another port. Friends then type it behind the address: `203.0.113.7:24800` |
| `--online` | for strangers: only the ready-made sentences in the chat |
| `--help` | all of them |

**Who decides.** The first player in the lobby can change the match, remove players and end a match. When that player leaves, the next one
can. The match starts five seconds after everybody has clicked *Ready*. Afterwards the lobby opens again.

**When the line of the server fails** and everybody is gone at once, the match waits for a good minute with its clock stopped. When everybody
quits on purpose, the lobby opens at once.

**Always on.** On a Linux machine that never sleeps, let the system start it. Put the folder in `/opt/riddlebound-server`, choose the password,
then:

    sudo useradd --system --create-home riddlebound
    sudo cp /opt/riddlebound-server/riddlebound-server.service /etc/systemd/system/
    sudo systemctl enable --now riddlebound-server
    journalctl -u riddlebound-server -f        # who joins, and how matches end

**New version:** server and players need the same one. Replace the folder, choose the password again, restart.

## 4. When the port cannot be opened

None of these has been tried with this game yet. My order:

1. **Ask your provider** for a public IPv4 address of your own. Some give one for free, others for a small amount a month. Then part 2 works.
2. **A tunnel such as playit.gg.** You start their program next to the game and make a *custom UDP* tunnel to port 24710. Friends type the
   address it gives you, with its port, under *Direct connect*. They install nothing. Everything takes a detour through that company, so it
   can be a little slower. Their free plan has 4 ports; check that custom UDP is still part of it.
3. **A private network such as Tailscale.** You and each friend install it and make an account. You share your PC with them by a link, and they
   type its `100.x.y.z` address under *Direct connect*. Free for private use. The list under *Multiplayer* stays empty that way.
4. **Rent a small Linux server** (a "VPS") and run the dedicated server there, see *Always on*. The smallest is enough, as long as it has an
   Intel or AMD processor (not ARM). Open UDP 24710 in its firewall and in the control panel of the company. Your own line then does not
   matter at all. This is also the best choice for large groups.

## 5. When somebody cannot join

| What they see | What it means |
|---|---|
| *No answer...* after about eight seconds | Nothing came back from that address. See below |
| *The password is not right.* | Capital letters count |
| *This server has a newer / an older version* | Send them the same file you use |
| *This game is full.* | More places: `--players` |
| *A match is running. You can join the next one.* | They wait in the lobby until it ends |
| The game is not in the list, in the same house | Firewall of the host: also `sudo ufw allow 24720:24723/udp`. Or the PC is in the guest wifi. *Direct connect* with the address in the corner of the lobby works in any case |
| *The connection was lost...* | Their game keeps trying for a minute, and their place is kept that long. After that they can join again |

**No answer over the internet:** let your friend click *Join* while this runs on your PC:

    sudo tcpdump -ni any udp port 24710

- Lines appear: the router is fine. Look at the firewall of your PC, and check that the game is open.
- Nothing appears: it does not get through your router. Is it UDP and not TCP? Is the inside address still that of your PC? Is the public
  address still the same? Otherwise your line cannot be reached: part 4.

## 6. How much it needs

Measured with test players on the finished server:

| | 8 players | 32 players, all in one street |
|---|---|---|
| Upload of the host during a match | 0.3 Mbit/s | 4 Mbit/s |
| Memory of the server | 0.2 GB | 0.2 GB |
| Processor | 2% of one core of a Ryzen 9700X | 2% |

When all 32 click *Ready* in the same second, there is a short peak that a slow line needs a few seconds for.

## 7. What was tested, and what not

**Tested** on one PC, with a simulated internet line in between: joining by address and password, the finished Linux and Windows servers, a
Linux and a Windows player in one match, delays up to 180 ms with 2% of all packets lost, a line that fails for 6 and for 31 seconds. All six
cities and 180 made-up hunts came out exactly the same on Linux and Windows and in five languages.

**Not tested:** a real Windows PC (it ran under Wine, with Direct3D 12 and with Vulkan), a real router, a real rented server, and the ways in part 4.
So try it with one friend first.

## Sources

- Tailscale: [free Personal plan](https://tailscale.com/pricing?plan=personal), [inviting or sharing](https://tailscale.com/docs/reference/inviting-vs-sharing.md), [sharing a device](https://tailscale.com/docs/features/sharing)
- playit.gg: [start page](https://playit.gg/), [ports in the free and the paid plan](https://playit.gg/support/playit-premium/), [on Linux](https://playit.gg/support/run-on-linux/)
- Microsoft: [the warning for unsigned programs](https://learn.microsoft.com/windows/apps/package-and-deploy/smartscreen-reputation), [Smart App Control](https://support.microsoft.com/en-us/topic/what-is-smart-app-control-285ea03d-fa88-4d56-882e-6698afdb7003)
