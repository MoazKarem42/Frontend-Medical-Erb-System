import { useTheme } from "@mui/material"
import TextField from "@mui/material/TextField"

const SearchField = ({ searchValue, placeholder, onSearchChange, sx }) => {
    const theme = useTheme()
    return (
        <>
            <TextField
                value={searchValue}
                onChange={onSearchChange}
                placeholder={placeholder ?? 'Search'}
                type="search"
                InputProps={{
                    autoComplete: 'new-password',
                    style: {
                        fontSize: '1rem',
                        height: '32px',
                    },
                    // endAdornment: (
                    //     <InputAdornment position='start'>
                    //         <Iconify icon="ph:magnifying-glass" width={20}  />
                    //     </InputAdornment>
                    // ),
                }}

                sx={{
                    width: '100%',
                    bgcolor: 'background.paper',
                    borderRadius: '6px',
                    borderColor: 'common.borderDark',
                    boxShadow: theme.customShadows.primary,
                    '& fieldset': {
                        borderRadius: '6px',
                    },

                    '& input': {
                        '&::placeholder': {
                            color: 'text.light',
                        },
                    },
                    ...sx
                }}
            />
        </>
    )
}

export default SearchField