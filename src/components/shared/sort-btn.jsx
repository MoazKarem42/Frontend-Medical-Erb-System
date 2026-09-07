import { useMemo } from 'react'
import { FormControl, InputLabel, OutlinedInput, Select, useTheme } from '@mui/material'
import { mainCardStyle } from 'src/shared'

const SortBtn = ({ label, value, onChange, children }) => {
    const theme = useTheme()
    const labelId = useMemo(() => `sort-btn-label-${Math.random().toString(36).substr(2, 9)}`, [])
    return (
        <>
            <FormControl
                sx={{
                    // m: 1,
                    minWidth: value ? '120px' : '100px',
                    width: value ? 'min-content' : '100px',
                    height: 32,
                    // display: 'flex',
                    // alignItems: 'center',
                    ...mainCardStyle,
                    border: 'none !important',
                    color: 'text.primary',
                    fontSize: '14px',
                    boxShadow: theme.customShadows.primary,

                    gap: 3,
                    '& .MuiInputBase-root': {
                        height: 32,
                        borderRadius: '6px',
                    },
                    '& .MuiSelect-select': {
                        paddingInlineStart: '4.75rem',
                        borderRadius: '6px',
                    },
                    '& .MuiFormLabel-root': {
                        transform: 'none',
                        left: '10px',
                        top: '15%',
                        minWidth: 'max-content',
                        width: 'max-content',
                        paddingRight: '8px',
                        pointerEvents: 'none',
                        // zIndex: -1,
                        fontWeight: 400,
                        fontSize: '14px',
                    },
                }}
            >
                <InputLabel id={labelId} color='text.secondary'>
                    {label ?? 'Sort By :'}
                </InputLabel>
                <Select
                    labelId={labelId}
                    value={value || ''}
                    onChange={onChange}
                    autoWidth
                    input={<OutlinedInput />}
                >
                    {children}
                </Select>
            </FormControl>
        </>
    )
}

export default SortBtn