<script lang="ts">
	import { clamp } from './motion.js';

	interface Props {
		/** Counts through the stages: 1.5 is halfway through the second one. */
		position: number;
		stage: number;
	}
	const { position, stage }: Props = $props();

	/** 0 to 1 while `position` moves between two points. */
	const between = (from: number, to: number) => clamp((position - from) / (to - from));
	const sorted = $derived(position > 0.35);
	const polish = $derived(between(1.3, 1.8));

	const ideas = [
		{ text: 'Pick a time', first: true, x: 2, y: 9, turn: -8 },
		{ text: 'Loyalty points', first: false, x: 24, y: 3, turn: 6 },
		{ text: 'Pay online', first: true, x: 30, y: 21, turn: 9 },
		{ text: 'Live chat', first: false, x: 5, y: 26, turn: 4 },
		{ text: 'Reminders', first: true, x: 18, y: 38, turn: -5 },
		{ text: 'Dark mode', first: false, x: 33, y: 44, turn: -9 }
	];
	const row = (index: number) =>
		ideas.slice(0, index).filter(({ first }) => first === ideas[index]?.first).length;

	const tasks = ['Booking', 'Payments', 'Reminders'];
	const built = (task: number) => between(2.1 + task * 0.12, 2.4 + task * 0.16);
	const services = ['Security', 'Backups', 'Monitoring'];
	const bookings = [
		{ name: 'Linh', time: 'Sat 08:00' },
		{ name: 'Tom', time: 'Sat 10:00' },
		{ name: 'Mai', time: 'Sun 06:00' }
	];
	const bars = [16, 21, 19, 28, 35, 44, 56];
</script>

<!-- One small product, a surf school's booking app, going through every stage. -->
<div class="stage" aria-hidden="true">
	<div class={['scene', `at-${stage}`]}>
		<div class={['board', { sorted }]}>
			<b class="column">First</b>
			<b class="column later">Later</b>
			{#each ideas as { text, first, x, y, turn }, i (text)}
				<span
					class={['idea', { first }]}
					style:--x={sorted ? (first ? 2 : 30) : x}
					style:--y={sorted ? 15 + row(i) * 13 : y}
					style:--turn="{sorted ? 0 : turn}deg"
					style:transition-delay="{sorted ? i * 50 : 0}ms"
					>{text}</span
				>
			{/each}
		</div>

		<div class="bars">
			{#each bars as height, i (i)}
				<i style:--h={height} style:--show={between(4 + i * 0.07, 4.25 + i * 0.07)}></i>
			{/each}
		</div>

		<div class="phone">
			<div class="screen ugly">
				<u>WELCOME TO SURF SCHOOL!!!</u>
				<em>*** Best price ***</em>
				<table>
					<tbody>
						<tr>
							<td>Date</td>
							<td>dd/mm/yy</td>
						</tr>
						<tr>
							<td>Time</td>
							<td>-- select --</td>
						</tr>
						<tr>
							<td>Code</td>
							<td></td>
						</tr>
					</tbody>
				</table>
				<strong>Error: invalid date</strong>
				<div><s>RESET</s><s>SUBMIT</s><s>CANCEL</s></div>
				<small>Click here for prices, click here for terms, click here if it does not work</small>
			</div>
			<div class="screen good" style:clip-path="inset(0 {100 - polish * 100}% 0 0)">
				<svg viewBox="0 0 230 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
					<rect width="230" height="150" fill="#8ec0ff" />
					<circle cx="172" cy="52" r="22" fill="white" />
					<path d="M0 92q29-24 58 0t58 0 58 0 58 0v60H0z" fill="#1257ff" />
					<path d="M-30 114q29-20 58 0t58 0 58 0 58 0 58 0v40H-30z" fill="#0a2a6b" />
					<path d="M62 98 104 74q12-5 12 2 0 5-10 10L68 104z" fill="white" />
				</svg>
				<div class="details">
					<b class="name">Morning surf lesson</b>
					<span class="about">2 hours, board included</span>
					<div class="days">
						<span>Fri<b>12</b></span><span class="picked">Sat<b>13</b></span
						><span>Sun<b>14</b></span>
					</div>
					<div class="times"><span>06:00</span><span class="picked">08:00</span></div>
					<b class="book">Book for $35</b>
				</div>
			</div>
			<i
				class="wipe"
				style:left="{polish * 100}%"
				style:opacity={stage === 1 && polish < 1 ? 1 : 0}
			></i>
		</div>

		<div class="tasks">
			{#each tasks as task, i (task)}
				<span class={{ done: built(i) === 1 }} style:--done={built(i)}>{task}<i></i></span>
			{/each}
			<b class={{ passed: position > 2.76 }}>Tests passed</b>
		</div>

		<div class="servers">
			{#each services as service, i (service)}
				<span class={{ up: position > 3.08 + i * 0.16 }}>{service}<i></i></span>
			{/each}
		</div>

		<div class="bookings">
			{#each bookings as { name, time }, i (name)}
				<span class={{ up: position > 4.12 + i * 0.2 }}
					><i></i><b>New booking</b>{name}, {time}</span
				>
			{/each}
		</div>
	</div>
</div>

<style>
	.stage {
		width: 100%;
		height: 100%;
		container-type: size;
	}
	/* Everything is measured in --u, so the scene scales as one drawing: 56 wide, 62 high. */
	.scene {
		--u: min(100cqw / 56, 100cqh / 62);
		--spring: cubic-bezier(0.2, 1.4, 0.4, 1);
		position: absolute;
		top: 50%;
		left: 50%;
		width: calc(var(--u) * 56);
		height: calc(var(--u) * 62);
		transform: translate(-50%, -50%);
		font-size: calc(var(--u) * 2.1);
		line-height: 1.25;
		color: var(--color-ink);
	}
	.stage {
		position: relative;
	}

	/* Decide */
	.board {
		position: absolute;
		inset: calc(var(--u) * 4) 0 0;
		transition:
			opacity 0.35s,
			transform 0.6s;
	}
	.scene:not(.at-0) .board {
		opacity: 0;
		transform: scale(0.7);
	}
	.column {
		position: absolute;
		top: calc(var(--u) * 6);
		left: calc(var(--u) * 2);
		font-size: calc(var(--u) * 3.6);
		opacity: 0;
		transition: opacity 0.4s;
	}
	.later {
		left: calc(var(--u) * 30);
		color: var(--color-soft);
	}
	.sorted .column {
		opacity: 1;
	}
	.idea {
		position: absolute;
		top: 0;
		left: 0;
		display: flex;
		align-items: center;
		width: calc(var(--u) * 24);
		height: calc(var(--u) * 11);
		padding: 0 calc(var(--u) * 2.4);
		border-radius: calc(var(--u) * 2);
		background: white;
		box-shadow: 0 calc(var(--u) * 0.6) calc(var(--u) * 2) #0a2a6b26;
		font-size: calc(var(--u) * 2.7);
		font-weight: 600;
		transform: translate(calc(var(--u) * var(--x)), calc(var(--u) * var(--y))) rotate(var(--turn));
		transition:
			transform 0.7s var(--spring),
			background 0.4s,
			color 0.4s;
	}
	.sorted .first {
		background: var(--color-blue);
		color: white;
	}
	.sorted .idea:not(.first) {
		background: #d9e9ff;
		box-shadow: none;
		color: var(--color-soft);
	}

	/* The phone */
	.phone {
		position: absolute;
		top: calc(var(--u) * 5);
		left: calc(var(--u) * 15);
		width: calc(var(--u) * 26);
		height: calc(var(--u) * 52);
		border: calc(var(--u) * 0.9) solid var(--color-ink);
		border-radius: calc(var(--u) * 4.2);
		background: var(--color-ink);
		box-shadow: 0 calc(var(--u) * 2) calc(var(--u) * 5) #0a2a6b33;
		transition:
			transform 0.8s cubic-bezier(0.3, 1.15, 0.4, 1),
			opacity 0.4s;
	}
	.at-0 .phone {
		opacity: 0;
		transform: translateY(calc(var(--u) * 14)) scale(0.85);
	}
	.at-2 .phone {
		transform: translateX(calc(var(--u) * -13));
	}
	.at-3 .phone {
		transform: translateY(calc(var(--u) * -10.5)) scale(0.72);
	}
	.at-4 .phone {
		transform: translateX(calc(var(--u) * -13));
	}
	.screen {
		position: absolute;
		inset: 0;
		overflow: hidden;
		border-radius: calc(var(--u) * 3.3);
	}
	.good {
		display: flex;
		flex-direction: column;
		background: white;
	}
	.good svg {
		width: 100%;
		height: 32%;
		flex: none;
	}
	.details {
		flex: 1;
		display: flex;
		flex-direction: column;
		padding: calc(var(--u) * 1.8);
	}
	.name {
		font-size: calc(var(--u) * 2.1);
		letter-spacing: -0.03em;
		white-space: nowrap;
	}
	.about {
		margin-top: calc(var(--u) * 0.4);
		font-size: calc(var(--u) * 1.7);
		color: var(--color-soft);
	}
	.days,
	.times {
		display: grid;
		grid-auto-flow: column;
		grid-auto-columns: 1fr;
		gap: calc(var(--u) * 0.9);
		margin-top: calc(var(--u) * 1.7);
		font-size: calc(var(--u) * 1.7);
		text-align: center;
	}
	.days span,
	.times span {
		padding: calc(var(--u) * 0.9) 0;
		border-radius: calc(var(--u) * 1.4);
		background: #eef6ff;
	}
	.days b {
		display: block;
		font-size: calc(var(--u) * 2.6);
	}
	.times {
		margin-top: calc(var(--u) * 0.9);
		font-weight: 600;
	}
	.details .picked {
		background: var(--color-blue);
		color: white;
	}
	.book {
		margin-top: auto;
		padding: calc(var(--u) * 1.5);
		border-radius: calc(var(--u) * 1.6);
		background: var(--color-dot);
		text-align: center;
	}
	/* Bad on purpose. */
	.ugly {
		padding: calc(var(--u) * 2.4) calc(var(--u) * 0.8);
		background: #d6d3c4;
		font-family: 'Times New Roman', serif;
		font-size: calc(var(--u) * 1.8);
		line-height: 1.15;
		color: #222;
	}
	.ugly u {
		display: block;
		background: #ffee58;
		color: #c4007a;
		font-size: calc(var(--u) * 2.5);
		font-weight: 700;
		text-align: center;
	}
	.ugly em {
		display: block;
		margin: calc(var(--u) * 1) 0 calc(var(--u) * 1) calc(var(--u) * 6);
		color: #007c80;
	}
	.ugly table {
		width: 92%;
		border-collapse: separate;
		border-spacing: calc(var(--u) * 0.3);
	}
	.ugly td {
		height: calc(var(--u) * 3.4);
		padding: 0 calc(var(--u) * 0.5);
		border: 2px inset #999;
	}
	.ugly td:last-child {
		background: white;
	}
	.ugly strong {
		display: block;
		margin: calc(var(--u) * 1.4) 0;
		color: #c40000;
	}
	.ugly s {
		display: inline-block;
		margin: 0 calc(var(--u) * 0.3) calc(var(--u) * 0.6) 0;
		padding: calc(var(--u) * 0.5);
		border: 2px outset #eee;
		background: #bbb;
		font-family: Arial, sans-serif;
		font-size: calc(var(--u) * 1.5);
		text-decoration: none;
	}
	.ugly small {
		display: block;
		margin-top: calc(var(--u) * 1.4);
		color: #0000d8;
		font-size: calc(var(--u) * 1.6);
		text-decoration: underline;
	}
	.wipe {
		position: absolute;
		inset: calc(var(--u) * -2) auto calc(var(--u) * -2) 0;
		width: calc(var(--u) * 0.5);
		margin-left: calc(var(--u) * -0.25);
		border-radius: 9px;
		background: var(--color-dot);
		transition: opacity 0.25s;
	}
	.wipe::after {
		content: '';
		position: absolute;
		top: 50%;
		left: 50%;
		width: calc(var(--u) * 4);
		height: calc(var(--u) * 4);
		margin: calc(var(--u) * -2);
		border: calc(var(--u) * 0.7) solid white;
		border-radius: 50%;
		background: var(--color-dot);
		box-shadow: 0 2px 12px #0a2a6b40;
	}

	/* Build */
	.tasks,
	.bookings {
		position: absolute;
		left: calc(var(--u) * 31);
		display: grid;
		gap: calc(var(--u) * 1.6);
		width: calc(var(--u) * 25);
	}
	.tasks {
		top: calc(var(--u) * 11);
		transition:
			opacity 0.35s,
			transform 0.6s var(--spring);
	}
	.scene:not(.at-2) .tasks {
		opacity: 0;
		transform: translateX(calc(var(--u) * 6));
	}
	.tasks span,
	.tasks b {
		padding: calc(var(--u) * 2);
		border-radius: calc(var(--u) * 2);
		background: white;
		box-shadow: 0 calc(var(--u) * 0.6) calc(var(--u) * 2) #0a2a6b1f;
		font-size: calc(var(--u) * 2.5);
		font-weight: 600;
	}
	.tasks i {
		display: block;
		height: calc(var(--u) * 0.9);
		margin-top: calc(var(--u) * 1.3);
		border-radius: 9px;
		background:
			linear-gradient(var(--color-blue) 0 0) 0 / calc(var(--done) * 100%) 100% no-repeat #d9e9ff;
	}
	.tasks .done i {
		background: var(--color-dot);
	}
	.tasks b {
		background: var(--color-dot);
		text-align: center;
		opacity: 0;
		transform: scale(0.8);
		transition:
			opacity 0.2s,
			transform 0.5s var(--spring);
	}
	.tasks .passed {
		opacity: 1;
		transform: none;
	}

	/* Run */
	.servers {
		position: absolute;
		inset: calc(var(--u) * 39.8) calc(var(--u) * 7) auto;
		display: grid;
		gap: calc(var(--u) * 0.7);
	}
	.servers span {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: calc(var(--u) * 6.4);
		padding: 0 calc(var(--u) * 2.6);
		border-radius: calc(var(--u) * 1.7);
		background: var(--color-night);
		color: white;
		font-size: calc(var(--u) * 2.6);
		font-weight: 600;
		opacity: 0;
		transform: translateY(calc(var(--u) * 12));
		transition:
			opacity 0.3s,
			transform 0.6s var(--spring);
	}
	.at-3 .servers .up {
		opacity: 1;
		transform: none;
	}
	.servers i,
	.bookings i {
		width: calc(var(--u) * 1.6);
		height: calc(var(--u) * 1.6);
		border-radius: 50%;
		background: #6fdca6;
	}
	.servers i {
		animation: alive 1.6s ease-in-out infinite;
	}
	@keyframes alive {
		50% {
			opacity: 0.35;
		}
	}

	/* Grow */
	.bars {
		position: absolute;
		inset: auto calc(var(--u) * -2) calc(var(--u) * 5) calc(var(--u) * 6);
		display: flex;
		align-items: flex-end;
		gap: calc(var(--u) * 1.2);
		height: calc(var(--u) * 56);
	}
	.bars i {
		flex: 1;
		height: calc(var(--u) * var(--h));
		border-radius: calc(var(--u) * 1.2) calc(var(--u) * 1.2) 0 0;
		background: #b5d6ff;
		transform: scaleY(var(--show));
		transform-origin: 50% 100%;
	}
	.bookings {
		top: calc(var(--u) * 17);
		left: calc(var(--u) * 26);
		width: calc(var(--u) * 27);
		font-size: calc(var(--u) * 2.4);
	}
	.bookings span {
		position: relative;
		padding: calc(var(--u) * 1.6) calc(var(--u) * 1.6) calc(var(--u) * 1.6) calc(var(--u) * 5);
		border-radius: calc(var(--u) * 2);
		background: white;
		box-shadow: 0 calc(var(--u) * 0.8) calc(var(--u) * 3) #0a2a6b33;
		color: var(--color-soft);
		opacity: 0;
		transform: translateY(calc(var(--u) * 5)) scale(0.92);
		transition:
			opacity 0.25s,
			transform 0.55s var(--spring);
	}
	.at-4 .bookings .up {
		opacity: 1;
		transform: none;
	}
	.bookings b {
		display: block;
		color: var(--color-ink);
	}
	.bookings i {
		position: absolute;
		top: calc(var(--u) * 2.1);
		left: calc(var(--u) * 1.9);
		background: var(--color-dot);
	}
</style>
