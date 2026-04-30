import { Card, Stack, Text } from '@wordpress/ui';

const stats = [
	{
		label: 'Average Mood',
		value: '8.4 / 10',
		trend: '+0.3 vs last week',
		tone: 'positive',
	},
	{
		label: 'Weekly Activity',
		value: '23',
		trend: '+5 vs last week',
		tone: 'positive',
	},
	{
		label: 'Vet Visits This Month',
		value: '2',
		trend: '1 routine, 1 follow-up',
		tone: 'neutral',
	},
];

const moodData = [
	{ day: 'Mon', score: 7.8 },
	{ day: 'Tue', score: 8.1 },
	{ day: 'Wed', score: 8.3 },
	{ day: 'Thu', score: 7.9 },
	{ day: 'Fri', score: 8.6 },
	{ day: 'Sat', score: 8.8 },
	{ day: 'Sun', score: 8.4 },
];

const chart = {
	width: 700,
	height: 260,
	top: 24,
	right: 20,
	bottom: 44,
	left: 38,
	maxScore: 10,
};

const chartInnerHeight = chart.height - chart.top - chart.bottom;
const barWidth = 54;
const barGap =
	( chart.width - chart.left - chart.right - barWidth * moodData.length ) /
	( moodData.length - 1 );

const styles = {
	page: {
		minHeight: '100vh',
		background: 'var(--wpds-color-bg-surface-neutral-weak)',
		color: 'var(--wpds-color-fg-content-neutral)',
		fontFamily: 'var(--wpds-typography-font-family-body)',
		padding: 'var(--wpds-dimension-padding-2xl)',
	},
	shell: {
		maxWidth: 'var(--wpds-dimension-surface-width-2xl)',
		marginInline: 'auto',
	},
	header: {
		marginBlockEnd: 'var(--wpds-dimension-gap-xl)',
	},
	subtitle: {
		color: 'var(--wpds-color-fg-content-neutral-weak)',
		marginBlockStart: 'var(--wpds-dimension-gap-xs)',
	},
	statGrid: {
		display: 'grid',
		gap: 'var(--wpds-dimension-gap-lg)',
		gridTemplateColumns:
			'repeat(auto-fit, minmax(var(--wpds-dimension-surface-width-xs), 1fr))',
	},
	statContent: {
		minHeight: 'calc(var(--wpds-dimension-base) * 24)',
	},
	statLabel: {
		color: 'var(--wpds-color-fg-content-neutral-weak)',
	},
	statValue: {
		marginBlockStart: 'var(--wpds-dimension-gap-md)',
	},
	statTrend: {
		color: 'var(--wpds-color-fg-content-neutral-weak)',
		marginBlockStart: 'var(--wpds-dimension-gap-sm)',
	},
	positiveTrend: {
		color: 'var(--wpds-color-fg-content-success)',
	},
	chartHeader: {
		marginBlockEnd: 'var(--wpds-dimension-gap-lg)',
	},
	chartDescription: {
		color: 'var(--wpds-color-fg-content-neutral-weak)',
		marginBlockStart: 'var(--wpds-dimension-gap-xs)',
	},
	chartWrap: {
		overflowX: 'auto',
	},
	chartSvg: {
		display: 'block',
		minWidth: 'var(--wpds-dimension-surface-width-lg)',
		width: '100%',
	},
};

function StatCard( { label, value, trend, tone } ) {
	const trendStyle =
		tone === 'positive'
			? { ...styles.statTrend, ...styles.positiveTrend }
			: styles.statTrend;

	return (
		<Card.Root render={ <section aria-label={ label } /> }>
			<Card.Content>
				<Stack direction="column" justify="space-between" style={ styles.statContent }>
					<div>
						<Text variant="heading-sm" render={ <h2 /> } style={ styles.statLabel }>
							{ label }
						</Text>
						<Text variant="heading-2xl" render={ <p /> } style={ styles.statValue }>
							{ value }
						</Text>
					</div>
					<Text variant="body-sm" render={ <p /> } style={ trendStyle }>
						{ trend }
					</Text>
				</Stack>
			</Card.Content>
		</Card.Root>
	);
}

export default function WellnessDashboard() {
	return (
		<main style={ styles.page }>
			<Stack direction="column" gap="xl" style={ styles.shell }>
				<header style={ styles.header }>
					<Text variant="heading-xl" render={ <h1 /> }>
						Wellness Dashboard
					</Text>
					<Text variant="body-md" render={ <p /> } style={ styles.subtitle }>
						This week at a glance
					</Text>
				</header>

				<div style={ styles.statGrid }>
					{ stats.map( ( stat ) => (
						<StatCard key={ stat.label } { ...stat } />
					) ) }
				</div>

				<Card.Root render={ <section aria-labelledby="mood-chart-title" /> }>
					<Card.Content>
						<div style={ styles.chartHeader }>
							<Text variant="heading-lg" render={ <h2 id="mood-chart-title" /> }>
								Average Daily Mood
							</Text>
							<Text
								variant="body-sm"
								render={ <p /> }
								style={ styles.chartDescription }
							>
								Last 7 days, scored out of 10
							</Text>
						</div>

						<div style={ styles.chartWrap }>
							<svg
								role="img"
								aria-label="Average daily mood for the last 7 days"
								viewBox={ `0 0 ${ chart.width } ${ chart.height }` }
								style={ styles.chartSvg }
							>
								<line
									x1={ chart.left }
									y1={ chart.top }
									x2={ chart.left }
									y2={ chart.height - chart.bottom }
									stroke="var(--wpds-color-stroke-surface-neutral-weak)"
									strokeWidth="1"
								/>
								<line
									x1={ chart.left }
									y1={ chart.height - chart.bottom }
									x2={ chart.width - chart.right }
									y2={ chart.height - chart.bottom }
									stroke="var(--wpds-color-stroke-surface-neutral)"
									strokeWidth="1"
								/>
								{ [ 5, 10 ].map( ( score ) => {
									const y =
										chart.top +
										chartInnerHeight -
										( score / chart.maxScore ) * chartInnerHeight;

									return (
										<g key={ score }>
											<line
												x1={ chart.left }
												y1={ y }
												x2={ chart.width - chart.right }
												y2={ y }
												stroke="var(--wpds-color-stroke-surface-neutral-weak)"
												strokeWidth="1"
											/>
											<text
												x={ chart.left - 12 }
												y={ y + 4 }
												fill="var(--wpds-color-fg-content-neutral-weak)"
												fontFamily="var(--wpds-typography-font-family-body)"
												fontSize="var(--wpds-typography-font-size-sm)"
												textAnchor="end"
											>
												{ score }
											</text>
										</g>
									);
								} ) }
								{ moodData.map( ( item, index ) => {
									const x = chart.left + index * ( barWidth + barGap );
									const barHeight =
										( item.score / chart.maxScore ) * chartInnerHeight;
									const y = chart.top + chartInnerHeight - barHeight;

									return (
										<g key={ item.day }>
											<rect
												x={ x }
												y={ y }
												width={ barWidth }
												height={ barHeight }
												rx="4"
												fill="var(--wpds-color-bg-thumb-brand)"
											>
												<title>{ `${ item.day }: ${ item.score } out of 10` }</title>
											</rect>
											<text
												x={ x + barWidth / 2 }
												y={ y - 10 }
												fill="var(--wpds-color-fg-content-neutral)"
												fontFamily="var(--wpds-typography-font-family-body)"
												fontSize="var(--wpds-typography-font-size-sm)"
												fontWeight="var(--wpds-typography-font-weight-medium)"
												textAnchor="middle"
											>
												{ item.score.toFixed( 1 ) }
											</text>
											<text
												x={ x + barWidth / 2 }
												y={ chart.height - 16 }
												fill="var(--wpds-color-fg-content-neutral-weak)"
												fontFamily="var(--wpds-typography-font-family-body)"
												fontSize="var(--wpds-typography-font-size-sm)"
												textAnchor="middle"
											>
												{ item.day }
											</text>
										</g>
									);
								} ) }
							</svg>
						</div>
					</Card.Content>
				</Card.Root>
			</Stack>
		</main>
	);
}
