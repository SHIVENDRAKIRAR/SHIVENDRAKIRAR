<picture>
  <source media="(max-width: 600px)" srcset="./assets/nightfall-mate2.svg">
  <img width="100%" src="./assets/midnight-mate2.svg" alt="Shivendra Kirar · Software developer · C++, Python and applied AI. White to move, mate in two. The position and hints are below.">
</picture>

I’m Shivendra. I build backend systems in Python and a chess engine in C++. If you like puzzles, try the one above before you scroll.

**[Resume (PDF) ↗](https://drive.google.com/file/d/1vhgNhOKt7W83p9o9L_wVsFSvxyRYtMtC/view?usp=sharing)** · MANIT Bhopal · Amazon ML Summer School 2026 · Codeforces Pupil ([snk27](https://codeforces.com/profile/snk27))

**White to move · Mate in two** &nbsp; [Play the position on Lichess ↗](https://lichess.org/analysis/standard/8/1N2N3/2r5/3qp2R/QP2kp1K/5R2/6B1/6B1_w_-_-_0_1)

<details>
<summary>Hint 1 · A tempting check</summary>

After **1. Rxf4+?** Black escapes to **d3**. Try a first move that gives no check at all.

</details>

<details>
<summary>Hint 2 · A hidden diagonal</summary>

Look along **a8–b7–c6–d5–e4**. Which white piece can move onto that diagonal? Which one can jump off it?

</details>

<details>
<summary>Solution · One key, 30 replies</summary>

**1. Qa8!** is the only move out of 52 that works. If Black could pass, White would have no mate in one. But Black has to move the rook or the queen.

After **1… Rc7**, the knight jumps from b7 to d6. The queen on d5 can’t take it because that would expose the king to the queen on a8. **2. Nd6#**. After **1… Qd7**, the same trick pins the rook on c6 instead. **2. Nc5#**.

The surprise is **1… Qd4 2. Re3#**. Black’s queen blocks the king’s escape to d4. The rook on e3 and the bishop on g2 both give check.

| Black’s reply | White mates |
| --- | --- |
| Qd7, Qd8, Qd3, Qd2, Qd1, Qe6, Re6, Rf6, Rg6, Rh6, Rb6, Ra6 | Nc5# |
| Qb5, Qa5, Qc4, Rc7, Rc8, Rc4, Rc3, Rc2, Rc1 | Nd6# |
| Qd6 | Nxd6# |
| Qc5 | Nxc5# |
| Qd4 | Re3# |
| Qf7, Qg8, Qb3, Qa2 | Nc5# or Nd6# |
| Rd6 | Nc5# or Nxd6# |
| Rc5 | Nxc5# or Nd6# |

</details>

<details>
<summary>Copy the position for ChessEngine</summary>

```text
8/1N2N3/2r5/3qp2R/QP2kp1K/5R2/6B1/6B1 w - - 0 1
```

Load the FEN in [ChessEngine](https://github.com/SHIVENDRAKIRAR/ChessEngine) and set the search depth to at least three plies.

</details>

## Featured projects

<a href="https://github.com/SHIVENDRAKIRAR/ChessEngine"><img align="left" width="21%" src="./assets/knight.svg" alt="ChessEngine"></a>

**[ChessEngine](https://github.com/SHIVENDRAKIRAR/ChessEngine)** &nbsp; `C++17` &nbsp; `Bitboards`<br>
Play against my engine in the browser. Load a position and see how a deeper search changes its choice of move.<br>
[How I cut the depth-3 search from 176,201 nodes to 6,696](https://github.com/SHIVENDRAKIRAR/ChessEngine#verification-and-benchmarks) ↗

<br clear="left">

<a href="https://github.com/SHIVENDRAKIRAR/HomeCloud"><img align="left" width="21%" src="./assets/drive.svg" alt="HomeCloud"></a>

**[HomeCloud](https://github.com/SHIVENDRAKIRAR/HomeCloud)** &nbsp; `FastAPI` &nbsp; `SQLite`<br>
Host files on your own computer, resume interrupted uploads and stream videos to your phone. Duplicate files share one copy on disk per account.<br>
[What survived a server restart mid-upload](https://github.com/SHIVENDRAKIRAR/HomeCloud#benchmarks) ↗

<br clear="left">

<a href="https://github.com/SHIVENDRAKIRAR/InsightAI"><img align="left" width="21%" src="./assets/lens.svg" alt="InsightAI"></a>

**[InsightAI](https://github.com/SHIVENDRAKIRAR/InsightAI)** &nbsp; `DuckDB` &nbsp; `MiniLM`<br>
Ask questions about a CSV and a PDF together. Verify each answer against the SQL, source rows and quoted passages.<br>
[Watch the 25-second demo](https://github.com/SHIVENDRAKIRAR/InsightAI/blob/main/docs/insightai-demo.mp4) ↗

<br clear="left">

## More projects

- **[StreamTips](https://github.com/SHIVENDRAKIRAR/StreamTips)** · Turn confirmed Razorpay tips into live OBS alerts over WebSockets.
- **[Sinly · URL Shortener](https://github.com/SHIVENDRAKIRAR/url-shortener)** · Shorten links, set expiry dates, generate QR codes and track clicks.
- **[YouTube Shorts Bot](https://github.com/SHIVENDRAKIRAR/ytbot)** · Turn a topic into a narrated, captioned Short and publish it to YouTube.
- **[Hiver Support Agent](https://github.com/SHIVENDRAKIRAR/hiver-support-agent)** · Draft replies from similar resolved tickets and flag requests for human review.

## Tech stack

<picture>
  <source media="(max-width: 600px)" srcset="./assets/stack-mobile.svg">
  <img width="100%" src="./assets/stack.svg" alt="C++, Python, JavaScript, FastAPI, Git, GitHub Actions, PostgreSQL, Redis, SQLite, DuckDB, Ollama and FFmpeg">
</picture>

## GitHub activity

![GitHub stats including contributions, active days, longest streak, public repositories, stars and primary languages](https://raw.githubusercontent.com/SHIVENDRAKIRAR/SHIVENDRAKIRAR/profile-art/stats.svg)

### Contribution snake

![An animated mint and violet snake collects the squares on my public GitHub contribution calendar](https://raw.githubusercontent.com/SHIVENDRAKIRAR/SHIVENDRAKIRAR/profile-art/snake.svg)

<sub>Activity covers the past year on my public calendar. Stars and languages count original public repositories. [How the graphics update](https://github.com/SHIVENDRAKIRAR/SHIVENDRAKIRAR/blob/main/scripts/activity.mjs)</sub>

## Inside the builds

### 01 &nbsp; How many chess positions can I skip?

I ran four positions through three versions of the search. Each looked three plies ahead. Each returned the same scores. The difference was how much of the tree it had to visit.

![Search nodes at depth three. Negamax 176,201. Alpha-beta 19,772. Alpha-beta with capture ordering 6,696.](./assets/nodes.svg)

Alpha-beta stops exploring a line once the other player has a better option. Trying captures early helped the engine find those cutoffs sooner. On this test, the two changes together reduced the node count by **96.2%**.

[Read the C++ search](https://github.com/SHIVENDRAKIRAR/ChessEngine/blob/main/src/search.cpp) · [Inspect the four positions](https://github.com/SHIVENDRAKIRAR/ChessEngine/blob/main/benchmarks/corpus.json) · [See the timings](https://github.com/SHIVENDRAKIRAR/ChessEngine#verification-and-benchmarks)

### 02 &nbsp; What survives a restart?

A 12 MiB upload is a third of the way through when the server restarts. The browser still has the file open. How much does it need to send again?

![HomeCloud retains the first 4 MiB and transfers the two remaining 4 MiB chunks after restart.](./assets/resume.svg)

HomeCloud writes each chunk to disk and calls `fsync` before recording the offset in SQLite. On retry, the browser asks for that offset. Here it gets **4 MiB** back and sends just the remaining **8 MiB**.

<details>
<summary>What if the server crashes between the disk write and the database update?</summary>

The file can be longer than the last committed offset. HomeCloud trims the extra bytes before writing the next chunk. If the client starts at the wrong offset, the server returns `409 Conflict`.

</details>

[Read the transfer code](https://github.com/SHIVENDRAKIRAR/HomeCloud/blob/main/app/transfers.py) · [Reproduce the recovery test](https://github.com/SHIVENDRAKIRAR/HomeCloud/tree/main/benchmarks)

### 03 &nbsp; Five suppliers, one word in a PDF

InsightAI’s sample dataset has **10,000 deliveries** split evenly across five suppliers. The policy says to review a supplier if its late delivery rate **exceeds 10%**. Who gets reviewed?

![Late delivery rates. A 5%, B 12%, C 10%, D 18%, E 8%. The policy threshold is 10%.](./assets/policy.svg)

<details>
<summary>Check your answer</summary>

**B and D.** B had 240 late deliveries and D had 360. C had exactly 200 out of 2,000. Change *exceeds* to *is at least* and C joins the list.

InsightAI compares the counts before rounding the percentages. You can open the evidence panel to check the SQL and the two policy passages behind the answer.

</details>

[Open the CSV](https://github.com/SHIVENDRAKIRAR/InsightAI/blob/main/sample/deliveries.csv) · [Read the policy](https://github.com/SHIVENDRAKIRAR/InsightAI/blob/main/sample/supplier_policy.pdf) · [Inspect the evidence](https://github.com/SHIVENDRAKIRAR/InsightAI/blob/main/docs/images/evidence.png)

### 04 &nbsp; Can a local model sort support tickets?

I compared keyword rules with Llama 3.1 on **44 human-checked AmazonHelp messages**. The rules classified 9 correctly. The local model got 33 right.

![Correct classifications in a 44-message spot check. Keyword rules 9, Llama 3.1 33.](./assets/classification.svg)

That still leaves **11 mistakes** in a small sample. The agent drafts a reply using similar resolved cases and flags requests for human review. One important filter keeps the current conversation out of its own search results.

[Read the evaluation](https://github.com/SHIVENDRAKIRAR/hiver-support-agent/blob/main/reports/report.md) · [See the conversation filter](https://github.com/SHIVENDRAKIRAR/hiver-support-agent/blob/main/src/retrieval.py#L243-L251)

## Three small design decisions

### Two simultaneous tips, one alert at a time

In [StreamTips](https://github.com/SHIVENDRAKIRAR/StreamTips), two viewers can tip at the same moment. The OBS overlay queues the second alert until the first animation finishes. If Razorpay delivers the same event twice, the server ignores the duplicate.

[See the alert queue](https://github.com/SHIVENDRAKIRAR/StreamTips/blob/main/frontend/overlay.html#L124-L143) · [Trace the webhook](https://github.com/SHIVENDRAKIRAR/StreamTips/blob/main/app/routers/webhooks.py#L36-L64)

### One set of scenes, two Shorts

The English and Hindi narrations can finish at different times. My YouTube bot generates the scene images once, then renders each version with its own voice, subtitle timing and font.

```text
                         ┌─ English audio + captions ──▶ English Short
Topic ──▶ Scene images ──┤
                         └─ Hindi audio + captions ────▶ Hindi Short
```

[Follow the render loop](https://github.com/SHIVENDRAKIRAR/ytbot/blob/master/scripts/run_short.py#L176-L218) · [Compare voice presets](https://github.com/SHIVENDRAKIRAR/ytbot/blob/master/pipeline/channel_presets.py#L50-L69)

### When a short link outlives its destination

Sinly gives guest links 24 hours. What if someone scans an old QR code and the URL is still in Redis?

| Link state | What the visitor gets |
| :--- | :--- |
| Active | A redirect to the original URL |
| Expired | `410 Gone` and the server clears the cached URL |
| Deleted or unknown | `404 Not Found` |

[Trace a redirect through FastAPI](https://github.com/SHIVENDRAKIRAR/url-shortener/blob/main/app/services/url_service.py#L122-L144)

![A cabin on the lake at night](./assets/lake.svg)

<p align="center"><strong>Still thinking about that knight?</strong> &nbsp; <a href="https://github.com/SHIVENDRAKIRAR#start-of-content">Back to the puzzle ↑</a></p>
