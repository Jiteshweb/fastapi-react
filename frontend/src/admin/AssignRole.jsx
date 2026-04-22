import {
    Box,
    Typography,
    Paper,
    Select,
    MenuItem,
    Checkbox,
    FormControlLabel,
    Button
} from "@mui/material"

import { useEffect, useState } from "react"
import api from "../api/axios"
import toast from "react-hot-toast"

function AssignPermission() {
    const [roles, setRoles] = useState([])
    const [permissions, setPermissions] = useState([])
    const [roleId, setRoleId] = useState("")
    const [selected, setSelected] = useState([])

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        try {
            const rolesRes = await api.get("admin/get-roles")
            const permRes = await api.get("admin/get-permissions")

            setRoles(rolesRes.data)
            setPermissions(permRes.data)
        } catch {
            toast.error("Failed to load data")
        }
    }

    const handleCheckbox = (id) => {
        if (selected.includes(id)) {
            setSelected(selected.filter((i) => i !== id))
        } else {
            setSelected([...selected, id])
        }
    }

    const handleAssign = async () => {
        if (!roleId) {
            toast.error("Select role")
            return
        }

        try {
            await api.post(`admin/roles/${roleId}/permissions`, {
                permission_ids: selected
            })

            toast.success("Permissions assigned")
        } catch {
            toast.error("Error assigning permissions")
        }
    }

    return (
        <Box sx={{ p: 3 }}>
            <Paper sx={{ p: 3 }}>
                <Typography variant="h6" mb={2}>
                    Assign Permissions to Role
                </Typography>

                {/* Role Dropdown */}
                <Select
                    fullWidth
                    value={roleId}
                    onChange={(e) => setRoleId(e.target.value)}
                >
                    <MenuItem value="">Select Role</MenuItem>
                    {roles.map((r) => (
                        <MenuItem key={r.id} value={r.id}>
                            {r.name}
                        </MenuItem>
                    ))}
                </Select>

                {/* Permissions List */}
                <Box sx={{ mt: 2 }}>
                    {permissions.length === 0 ? (
                        <Typography>No Permissions Found</Typography>
                    ) : (
                        permissions.map((p) => (
                            <FormControlLabel
                                key={p.id}
                                control={
                                    <Checkbox
                                        checked={selected.includes(p.id)}
                                        onChange={() => handleCheckbox(p.id)}
                                    />
                                }
                                label={p.name}
                            />
                        ))
                    )}
                </Box>

                <Button
                    variant="contained"
                    sx={{ mt: 2 }}
                    onClick={handleAssign}
                >
                    Assign
                </Button>
            </Paper>
        </Box>
    )
}

export default AssignPermission