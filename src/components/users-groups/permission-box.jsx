import { Stack, Typography } from '@mui/material'
import Iconify from '../iconify'

const PermissionBox = ({prem, handleRemovePermission}) => {
    const { name, id } = prem
  return (
    <Stack onClick={() => handleRemovePermission(id)} direction='row' alignItems='center' spacing={.7} key={id} sx={{
        color: 'system.cyan',
        bgcolor: 'system.cyanLight',
        borderRadius: '6px',
        p: '4px 8px',
        border: '1px solid currentColor',
    }}>
        <Typography variant="body2" color='inherit'>{name}</Typography>
       {handleRemovePermission &&     <Iconify icon='line-md:close' color='inherit' width={16} sx={{
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                    color: 'error.main',
                },
            }} />}
    </Stack>
  )
}

export default PermissionBox