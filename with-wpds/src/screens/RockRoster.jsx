import { Badge, Button, Card, Stack, Text } from '@wordpress/ui';

const rocks = [
	{
		name: 'Pebbles',
		status: 'Thriving',
		lastCheckIn: '2 days ago',
	},
	{
		name: 'Boulder Jr.',
		status: 'Needs Attention',
		lastCheckIn: '1 hour ago',
	},
	{
		name: 'Granite Smith',
		status: 'Thriving',
		lastCheckIn: '5 days ago',
	},
	{
		name: 'Slate',
		status: 'Vet Required',
		lastCheckIn: '3 hours ago',
	},
	{
		name: 'Basalt',
		status: 'Thriving',
		lastCheckIn: 'Yesterday',
	},
	{
		name: 'Marble Mae',
		status: 'Needs Attention',
		lastCheckIn: '4 days ago',
	},
	{
		name: 'Quartz',
		status: 'Thriving',
		lastCheckIn: '12 minutes ago',
	},
	{
		name: 'Obsidian',
		status: 'Vet Required',
		lastCheckIn: '1 week ago',
	},
];

const statusIntent = {
	Thriving: 'stable',
	'Needs Attention': 'medium',
	'Vet Required': 'high',
};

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
	titleGroup: {
		minWidth: 'min(var(--wpds-dimension-surface-width-xs), 100%)',
	},
	subtitle: {
		color: 'var(--wpds-color-fg-content-neutral-weak)',
		marginBlockStart: 'var(--wpds-dimension-gap-xs)',
	},
	tableWrap: {
		overflowX: 'auto',
	},
	table: {
		width: '100%',
		borderCollapse: 'collapse',
		minWidth: 'var(--wpds-dimension-surface-width-md)',
	},
	headCell: {
		borderBlockEnd:
			'var(--wpds-border-width-xs) solid var(--wpds-color-stroke-surface-neutral)',
		color: 'var(--wpds-color-fg-content-neutral-weak)',
		fontFamily: 'var(--wpds-typography-font-family-body)',
		fontSize: 'var(--wpds-typography-font-size-sm)',
		fontWeight: 'var(--wpds-typography-font-weight-medium)',
		lineHeight: 'var(--wpds-typography-line-height-sm)',
		paddingBlock: 'var(--wpds-dimension-padding-sm)',
		paddingInline: 'var(--wpds-dimension-padding-md)',
		textAlign: 'left',
		whiteSpace: 'nowrap',
	},
	rowCell: {
		borderBlockEnd:
			'var(--wpds-border-width-xs) solid var(--wpds-color-stroke-surface-neutral-weak)',
		fontFamily: 'var(--wpds-typography-font-family-body)',
		fontSize: 'var(--wpds-typography-font-size-md)',
		lineHeight: 'var(--wpds-typography-line-height-md)',
		paddingBlock: 'var(--wpds-dimension-padding-md)',
		paddingInline: 'var(--wpds-dimension-padding-md)',
		verticalAlign: 'middle',
	},
	nameCell: {
		color: 'var(--wpds-color-fg-content-neutral)',
		fontWeight: 'var(--wpds-typography-font-weight-medium)',
	},
	mutedCell: {
		color: 'var(--wpds-color-fg-content-neutral-weak)',
	},
	actionCell: {
		textAlign: 'right',
	},
	actionHeader: {
		textAlign: 'right',
	},
};

export default function RockRoster() {
	return (
		<main style={ styles.page }>
			<Stack direction="column" gap="xl" style={ styles.shell }>
				<Stack
					align="flex-start"
					justify="space-between"
					wrap="wrap"
					gap="md"
					style={ styles.header }
				>
					<div style={ styles.titleGroup }>
						<Text variant="heading-xl" render={ <h1 /> }>
							Rock Roster
						</Text>
						<Text variant="body-md" render={ <p /> } style={ styles.subtitle }>
							Track every rock&apos;s wellness journey
						</Text>
					</div>
					<Button variant="solid" tone="brand">
						Add Rock
					</Button>
				</Stack>

				<Card.Root render={ <section aria-label="Rock roster list" /> }>
					<Card.Content>
						<div style={ styles.tableWrap }>
							<table style={ styles.table }>
								<thead>
									<tr>
										<th scope="col" style={ styles.headCell }>
											Name
										</th>
										<th scope="col" style={ styles.headCell }>
											Status
										</th>
										<th scope="col" style={ styles.headCell }>
											Last check-in
										</th>
										<th
											scope="col"
											style={ { ...styles.headCell, ...styles.actionHeader } }
										>
											Action
										</th>
									</tr>
								</thead>
								<tbody>
									{ rocks.map( ( rock ) => (
										<tr key={ rock.name }>
											<td style={ { ...styles.rowCell, ...styles.nameCell } }>
												{ rock.name }
											</td>
											<td style={ styles.rowCell }>
												<Badge intent={ statusIntent[ rock.status ] }>
													{ rock.status }
												</Badge>
											</td>
											<td style={ { ...styles.rowCell, ...styles.mutedCell } }>
												{ rock.lastCheckIn }
											</td>
											<td style={ { ...styles.rowCell, ...styles.actionCell } }>
												<Button variant="outline" tone="neutral" size="compact">
													Check In
												</Button>
											</td>
										</tr>
									) ) }
								</tbody>
							</table>
						</div>
					</Card.Content>
				</Card.Root>
			</Stack>
		</main>
	);
}
