import styled from 'styled-components'
import { FilteredStaysType } from '../../utils/types.ts'
import Heading from '../../ui/Heading.tsx'
import {
    DefaultLegendContent,
    Label,
    LabelList,
    LabelProps,
    Legend,
    Pie,
    PieChart,
    PieSectorShapeProps,
    ResponsiveContainer,
    Sector,
    Tooltip,
} from 'recharts'
import { useDarkMode } from '../../context/DarkModeContext.tsx'

type DurationData = {
    duration: string
    value: number
    color: string
}

const ChartBox = styled.div`
    /* Box */
    background-color: var(--color-grey-0);
    border: 1px solid var(--color-grey-100);
    border-radius: var(--border-radius-md);

    padding: 2.4rem 3.2rem;
    grid-column: 3 / span 2;

    & > *:first-child {
        margin-bottom: 1.6rem;
    }
`

const startDataLight = [
    {
        duration: '1 night',
        value: 0,
        color: '#ef4444',
    },
    {
        duration: '2 nights',
        value: 0,
        color: '#f97316',
    },
    {
        duration: '3 nights',
        value: 0,
        color: '#eab308',
    },
    {
        duration: '4-5 nights',
        value: 0,
        color: '#84cc16',
    },
    {
        duration: '6-7 nights',
        value: 0,
        color: '#22c55e',
    },
    {
        duration: '8-14 nights',
        value: 0,
        color: '#14b8a6',
    },
    {
        duration: '15-21 nights',
        value: 0,
        color: '#3b82f6',
    },
    {
        duration: '21+ nights',
        value: 0,
        color: '#a855f7',
    },
]

const startDataDark = [
    {
        duration: '1 night',
        value: 0,
        color: '#b91c1c',
    },
    {
        duration: '2 nights',
        value: 0,
        color: '#c2410c',
    },
    {
        duration: '3 nights',
        value: 0,
        color: '#a16207',
    },
    {
        duration: '4-5 nights',
        value: 0,
        color: '#4d7c0f',
    },
    {
        duration: '6-7 nights',
        value: 0,
        color: '#15803d',
    },
    {
        duration: '8-14 nights',
        value: 0,
        color: '#0f766e',
    },
    {
        duration: '15-21 nights',
        value: 0,
        color: '#1d4ed8',
    },
    {
        duration: '21+ nights',
        value: 0,
        color: '#7e22ce',
    },
]

function DurationChart({
    confirmedStays,
}: {
    confirmedStays: FilteredStaysType[]
}) {
    const { isDarkMode } = useDarkMode()
    const startingData = isDarkMode ? startDataDark : startDataLight

    const data = prepareData(startingData, confirmedStays)

    return (
        <ChartBox>
            <Heading as="h3">Stay duration summary</Heading>
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie
                        data={data}
                        nameKey="duration"
                        dataKey="value"
                        innerRadius={70}
                        outerRadius={100}
                        isAnimationActive={false}
                        cx="40%"
                        cy="40%"
                        shape={(props: PieSectorShapeProps) =>
                            CustomChartField(data, props)
                        }
                        paddingAngle={2}
                    >
                        <LabelList
                            content={(props: LabelProps) =>
                                CustomChartLabel(data, props)
                            }
                        />
                    </Pie>
                    <Tooltip />
                    <Legend
                        verticalAlign="top"
                        align="right"
                        width="30%"
                        layout="vertical"
                        iconSize={15}
                        iconType="circle"
                        content={(props) => {
                            const payload = data.map((entry) => ({
                                color: entry.color,
                                payload: entry,
                                type: props.iconType,
                                value: entry.duration,
                            }))
                            return (
                                <DefaultLegendContent
                                    {...props}
                                    payload={payload}
                                />
                            )
                        }}
                    />
                </PieChart>
            </ResponsiveContainer>
        </ChartBox>
    )
}

export default DurationChart

const CustomChartField = (
    finalData: DurationData[],
    props: PieSectorShapeProps
) => (
    <Sector
        {...props}
        fill={finalData[props.index % (finalData.length ?? 0)].color ?? ''}
        stroke={finalData[props.index % (finalData.length ?? 0)].color ?? ''}
    />
)

const CustomChartLabel = (finalData: DurationData[], props: LabelProps) => (
    <Label
        {...props}
        fill={
            finalData[(props.index ?? 0) % (finalData.length ?? 0)].color ?? ''
        }
        position="outside"
        offset={20}
    >
        {finalData[(props.index ?? 0) % (finalData.length ?? 0)].value > 0
            ? finalData[(props.index ?? 0) % (finalData.length ?? 0)].value
            : ''}
    </Label>
)

function prepareData(startData: DurationData[], stays: FilteredStaysType[]) {
    // A bit ugly code, but sometimes this is what it takes when working with real data 😅

    function incArrayValue(arr: DurationData[], field: string) {
        return arr.map((obj) =>
            obj.duration === field ? { ...obj, value: obj.value + 1 } : obj
        )
    }

    return stays
        .reduce((arr, cur) => {
            const num = cur.numNights ?? 0
            if (num === 1) return incArrayValue(arr, '1 night')
            if (num === 2) return incArrayValue(arr, '2 nights')
            if (num === 3) return incArrayValue(arr, '3 nights')
            if ([4, 5].includes(num)) return incArrayValue(arr, '4-5 nights')
            if ([6, 7].includes(num)) return incArrayValue(arr, '6-7 nights')
            if (num >= 8 && num <= 14) return incArrayValue(arr, '8-14 nights')
            if (num >= 15 && num <= 21)
                return incArrayValue(arr, '15-21 nights')
            if (num >= 21) return incArrayValue(arr, '21+ nights')
            return arr
        }, startData)
        .filter((obj) => obj.value > 0)
}
