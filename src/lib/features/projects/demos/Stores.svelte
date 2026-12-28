<div class="scene">
	<div class="phone left"><i></i><b></b><b></b></div>
	<div class="phone right"><i></i><b></b><b></b></div>
	<p><span>App Store</span><span>Google Play</span></p>
</div>

<style>
	.scene {
		position: relative;
		height: 420px;
	}
	.phone {
		position: absolute;
		left: calc(50% - 80px);
		display: grid;
		gap: 10px;
		align-content: start;
		width: 160px;
		height: 316px;
		padding: 30px 14px;
		border: 8px solid var(--color-ink);
		border-radius: 32px;
		background: white;
	}
	/* Both start as one phone, then split. */
	.left {
		translate: -96px;
		animation: split 1s 0.5s cubic-bezier(0.3, 1.4, 0.4, 1) both;
	}
	.right {
		translate: 96px;
		border-radius: 14px;
		animation: split 1s 0.5s cubic-bezier(0.3, 1.4, 0.4, 1) both;
	}
	@keyframes split {
		from {
			translate: 0;
		}
	}
	i {
		width: 74px;
		height: 74px;
		margin: 8px auto 12px;
		border-radius: 50%;
		background: var(--color-dot);
	}
	b {
		height: 26px;
		border-radius: 8px;
		background: #e0f3ff;
	}
	p {
		position: absolute;
		inset: auto 0 34px;
		display: flex;
		justify-content: center;
		font-weight: 700;
		text-align: center;
		animation: show 0.4s 1.3s both;
	}
	span {
		width: 192px;
	}
	@keyframes show {
		from {
			opacity: 0;
		}
	}
	@media (max-width: 460px) {
		.phone {
			left: calc(50% - 68px);
			width: 136px;
			height: 280px;
		}
		.left {
			translate: -76px;
		}
		.right {
			translate: 76px;
		}
		span {
			width: 152px;
		}
	}
</style>
