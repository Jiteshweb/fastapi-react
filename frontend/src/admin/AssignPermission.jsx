import { useEffect, useState } from "react"
import api from "../api/axios"
import toast from "react-hot-toast"

function AssignPermission() {
    const [roles, setRoles] = useState([])
    const [permissions, setPermissions] = useState([])
    const [roleId, setRoleId] = useState("")
    const [selected, setSelected] = useState([])

    // Load roles & permissions
    useEffect(() => {
        fetchInitialData()
    }, [])

    const fetchInitialData = async () => {
        try {
            const rolesRes = await api.get("admin/get-roles")
            const permRes = await api.get("admin/get-permissions")

            setRoles(rolesRes.data)
            setPermissions(permRes.data)
        } catch {
            toast.error("Failed to load data")
        }
    }

    // Role change → load assigned permissions
    const handleRoleChange = async (id) => {
        setRoleId(id)
        setSelected([])

        if (!id) return

        try {
            const res = await api.get(`admin/roles/${id}`)
            setSelected(res.data.permissions || [])
        } catch {
            toast.error("Failed to load role permissions")
        }
    }

    // Checkbox toggle
    const handleCheckbox = (id) => {
        if (selected.includes(id)) {
            setSelected(selected.filter((i) => i !== id))
        } else {
            setSelected([...selected, id])
        }
    }

    // Assign permissions
    const handleAssign = async () => {
        if (!roleId) {
            toast.error("Please select a role")
            return
        }

        try {
            await api.post(`admin/roles/${roleId}/permissions`, {
                permission_ids: selected
            })

            toast.success("Permissions assigned successfully")
        } catch {
            toast.error("Error assigning permissions")
        }
    }

    return (
        <div style={{ padding: "20px" }}>
            <h2>Assign Permissions</h2>

            {/* Role Dropdown */}
            <div style={{ marginBottom: "15px" }}>
                <select
                    value={roleId}
                    onChange={(e) => handleRoleChange(e.target.value)}
                >
                    <option value="">Select Role</option>
                    {roles.map((r) => (
                        <option key={r.id} value={r.id}>
                            {r.name}
                        </option>
                    ))}
                </select>
            </div>

            {/* Permissions List */}
            <div style={{ marginBottom: "15px" }}>
                {permissions.length === 0 ? (
                    <p>No Permissions Found</p>
                ) : (
                    permissions.map((p) => (
                        <div key={p.id}>
                            <input
                                type="checkbox"
                                checked={selected.includes(p.id)}
                                onChange={() => handleCheckbox(p.id)}
                            />
                            {p.name}
                        </div>
                    ))
                )}
            </div>

            {/* Assign Button */}
            <button onClick={handleAssign}>
                Assign Permissions
            </button>
        </div>
    )
}

export default AssignPermission