import {
    TextField,
    Button,
    Box,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Paper,
    Typography,
    Card,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Chip,
    InputAdornment,
    Tooltip,
    TablePagination,
    TableContainer,
    Skeleton,
} from "@mui/material"

import { useState, useEffect } from "react"
import api from "../api/axios"
import toast from "react-hot-toast"

import SearchIcon from "@mui/icons-material/Search"
import AddIcon from "@mui/icons-material/Add"
import DeleteIcon from "@mui/icons-material/Delete"
import EditIcon from "@mui/icons-material/Edit"
import CloseIcon from "@mui/icons-material/Close"
import MoreVertIcon from "@mui/icons-material/MoreVert"
import CheckCircleIcon from "@mui/icons-material/CheckCircle"
import LockIcon from "@mui/icons-material/Lock"

function Permissions() {
    const [name, setName] = useState("")
    const [permissions, setPermissions] = useState([])
    const [loading, setLoading] = useState(false)
    const [openDialog, setOpenDialog] = useState(false)
    const [searchQuery, setSearchQuery] = useState("")
    const [page, setPage] = useState(0)
    const [rowsPerPage, setRowsPerPage] = useState(10)
    const [editingId, setEditingId] = useState(null)
    const [editingName, setEditingName] = useState("")
    const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
    const [deleteTargetId, setDeleteTargetId] = useState(null)

    const fetchPermissions = async () => {
        setLoading(true)
        try {
            const res = await api.get("admin/get-permissions")
            setPermissions(res.data)
        } catch {
            toast.error("Failed to load permissions")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchPermissions()
    }, [])

    const handleOpenDialog = () => {
        setEditingId(null)
        setName("")
        setEditingName("")
        setOpenDialog(true)
    }

    const handleCloseDialog = () => {
        setOpenDialog(false)
        setEditingId(null)
        setName("")
        setEditingName("")
    }

    const handleSubmit = async () => {
        const permissionName = editingId ? editingName : name

        if (!permissionName.trim()) {
            toast.error("Permission name required")
            return
        }

        try {
            if (editingId) {
                // Update permission
                await api.put(`admin/permissions/${editingId}`, { name: permissionName })
                toast.success("Permission updated")
            } else {
                // Create new permission
                await api.post("admin/permissions", { name: permissionName })
                toast.success("Permission created")
            }

            setName("")
            setEditingName("")
            setEditingId(null)
            handleCloseDialog()
            fetchPermissions()
        } catch (err) {
            toast.error(editingId ? "Error updating permission" : "Error creating permission")
        }
    }

    const handleEdit = (permission) => {
        setEditingId(permission.id)
        setEditingName(permission.name)
        setOpenDialog(true)
    }

    const handleDeleteClick = (id) => {
        setDeleteTargetId(id)
        setDeleteConfirmOpen(true)
    }

    const handleDeleteConfirm = async () => {
        try {
            await api.delete(`admin/permissions/${deleteTargetId}`)
            toast.success("Permission deleted")
            fetchPermissions()
            setDeleteConfirmOpen(false)
            setDeleteTargetId(null)
        } catch {
            toast.error("Error deleting permission")
        }
    }

    // Filter permissions based on search query
    const filteredPermissions = permissions.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
    )

    const paginatedPermissions = filteredPermissions.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
    )

    return (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {/* Page Header */}
            <Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1 }}>
                    <LockIcon sx={{ fontSize: "28px", color: "#667eea" }} />
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 700,
                            color: "#1a1a1a",
                            fontSize: "28px",
                        }}
                    >
                        Permissions
                    </Typography>
                </Box>
                <Typography sx={{ color: "#7a8494", fontSize: "14px" }}>
                    Manage system permissions and access controls
                </Typography>
            </Box>

            {/* Create Permission Card */}
            <Card
                sx={{
                    p: 3,
                    borderRadius: "16px",
                    border: "1px solid #e8ecf1",
                    background: "linear-gradient(135deg, rgba(102, 126, 234, 0.02) 0%, rgba(245, 87, 108, 0.02) 100%)",
                    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
                        border: "1px solid #d4dce6",
                    },
                }}
            >
                <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2.5 }}>
                    <Box
                        sx={{
                            width: 40,
                            height: 40,
                            borderRadius: "10px",
                            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "white",
                        }}
                    >
                        <AddIcon />
                    </Box>
                    <Typography
                        sx={{
                            fontSize: "16px",
                            fontWeight: 700,
                            color: "#1a1a1a",
                        }}
                    >
                        Create New Permission
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleOpenDialog}
                    sx={{
                        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        borderRadius: "10px",
                        textTransform: "none",
                        fontSize: "14px",
                        fontWeight: 600,
                        py: 1.2,
                        px: 3,
                        boxShadow: "0 4px 15px rgba(102, 126, 234, 0.3)",
                        transition: "all 0.3s ease",
                        "&:hover": {
                            transform: "translateY(-2px)",
                            boxShadow: "0 6px 20px rgba(102, 126, 234, 0.4)",
                        },
                    }}
                >
                    Add Permission
                </Button>
            </Card>

            {/* Permissions Table */}
            <Card
                sx={{
                    borderRadius: "16px",
                    border: "1px solid #e8ecf1",
                    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
                    overflow: "hidden",
                }}
            >
                {/* Search Bar */}
                <Box sx={{ p: 3, pb: 2, borderBottom: "1px solid #e8ecf1" }}>
                    <TextField
                        placeholder="Search permissions..."
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value)
                            setPage(0)
                        }}
                        fullWidth
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon sx={{ color: "#7a8494" }} />
                                </InputAdornment>
                            ),
                        }}
                        sx={{
                            "& .MuiOutlinedInput-root": {
                                borderRadius: "10px",
                                transition: "all 0.2s ease",
                                backgroundColor: "#f5f7fa",
                                border: "1px solid #e8ecf1",
                                "&:hover": {
                                    backgroundColor: "#f0f2f5",
                                    border: "1px solid #d4dce6",
                                },
                                "&.Mui-focused": {
                                    backgroundColor: "#ffffff",
                                    border: "1px solid #667eea",
                                    boxShadow: "0 0 0 3px rgba(102, 126, 234, 0.1)",
                                },
                            },
                        }}
                    />
                </Box>

                {/* Table */}
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: "#f5f7fa", borderBottom: "2px solid #e8ecf1" }}>
                                <TableCell
                                    sx={{
                                        fontWeight: 700,
                                        color: "#3d4454",
                                        fontSize: "13px",
                                        textTransform: "uppercase",
                                        letterSpacing: "0.5px",
                                        py: 2,
                                    }}
                                >
                                    ID
                                </TableCell>
                                <TableCell
                                    sx={{
                                        fontWeight: 700,
                                        color: "#3d4454",
                                        fontSize: "13px",
                                        textTransform: "uppercase",
                                        letterSpacing: "0.5px",
                                        py: 2,
                                    }}
                                >
                                    Permission Name
                                </TableCell>
                                <TableCell
                                    align="right"
                                    sx={{
                                        fontWeight: 700,
                                        color: "#3d4454",
                                        fontSize: "13px",
                                        textTransform: "uppercase",
                                        letterSpacing: "0.5px",
                                        py: 2,
                                    }}
                                >
                                    Actions
                                </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {loading ? (
                                // Skeleton loading
                                Array.from({ length: 5 }).map((_, index) => (
                                    <TableRow key={index} sx={{ borderBottom: "1px solid #e8ecf1" }}>
                                        <TableCell>
                                            <Skeleton width={30} />
                                        </TableCell>
                                        <TableCell>
                                            <Skeleton width={200} />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Skeleton width={80} />
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : paginatedPermissions.length === 0 ? (
                                <TableRow sx={{ borderBottom: "1px solid #e8ecf1" }}>
                                    <TableCell colSpan={3} align="center" sx={{ py: 4 }}>
                                        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                                            <LockIcon sx={{ fontSize: "48px", color: "#d4dce6", mb: 1 }} />
                                            <Typography sx={{ color: "#7a8494", fontSize: "14px" }}>
                                                {searchQuery ? "No permissions match your search" : "No permissions found"}
                                            </Typography>
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            ) : (
                                paginatedPermissions.map((permission, index) => (
                                    <TableRow
                                        key={permission.id}
                                        sx={{
                                            borderBottom: "1px solid #e8ecf1",
                                            transition: "all 0.2s ease",
                                            backgroundColor: index % 2 === 0 ? "#ffffff" : "#fafbfc",
                                            "&:hover": {
                                                backgroundColor: "#f0f2f5",
                                            },
                                        }}
                                    >
                                        <TableCell
                                            sx={{
                                                color: "#667eea",
                                                fontWeight: 600,
                                                fontSize: "13px",
                                            }}
                                        >
                                            #{permission.id}
                                        </TableCell>
                                        <TableCell
                                            sx={{
                                                fontWeight: 500,
                                                color: "#1a1a1a",
                                                fontSize: "14px",
                                            }}
                                        >
                                            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                                                <Box
                                                    sx={{
                                                        width: 8,
                                                        height: 8,
                                                        borderRadius: "50%",
                                                        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                                    }}
                                                />
                                                {permission.name}
                                            </Box>
                                        </TableCell>
                                        <TableCell align="right">
                                            <Box sx={{ display: "flex", gap: 0.5, justifyContent: "flex-end" }}>
                                                <Tooltip title="Edit">
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => handleEdit(permission)}
                                                        sx={{
                                                            color: "#667eea",
                                                            transition: "all 0.2s ease",
                                                            "&:hover": {
                                                                backgroundColor: "rgba(102, 126, 234, 0.1)",
                                                                transform: "scale(1.1)",
                                                            },
                                                        }}
                                                    >
                                                        <EditIcon sx={{ fontSize: "18px" }} />
                                                    </IconButton>
                                                </Tooltip>
                                                <Tooltip title="Delete">
                                                    <IconButton
                                                        size="small"
                                                        onClick={() => handleDeleteClick(permission.id)}
                                                        sx={{
                                                            color: "#f5576c",
                                                            transition: "all 0.2s ease",
                                                            "&:hover": {
                                                                backgroundColor: "rgba(245, 87, 108, 0.1)",
                                                                transform: "scale(1.1)",
                                                            },
                                                        }}
                                                    >
                                                        <DeleteIcon sx={{ fontSize: "18px" }} />
                                                    </IconButton>
                                                </Tooltip>
                                            </Box>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>

                {/* Pagination */}
                {filteredPermissions.length > 0 && (
                    <Box sx={{ borderTop: "1px solid #e8ecf1" }}>
                        <TablePagination
                            rowsPerPageOptions={[5, 10, 25, 50]}
                            component="div"
                            count={filteredPermissions.length}
                            rowsPerPage={rowsPerPage}
                            page={page}
                            onPageChange={(event, newPage) => setPage(newPage)}
                            onRowsPerPageChange={(event) => {
                                setRowsPerPage(parseInt(event.target.value, 10))
                                setPage(0)
                            }}
                            sx={{
                                backgroundColor: "#fafbfc",
                                "& .MuiTablePagination-toolbar": {
                                    color: "#7a8494",
                                    fontSize: "13px",
                                },
                            }}
                        />
                    </Box>
                )}
            </Card>

            {/* Create/Edit Permission Dialog */}
            <Dialog
                open={openDialog}
                onClose={handleCloseDialog}
                maxWidth="sm"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: "16px",
                        border: "1px solid #e8ecf1",
                    },
                }}
            >
                <DialogTitle
                    sx={{
                        fontSize: "18px",
                        fontWeight: 700,
                        color: "#1a1a1a",
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                        pb: 2,
                    }}
                >
                    <Box
                        sx={{
                            width: 36,
                            height: 36,
                            borderRadius: "8px",
                            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "white",
                        }}
                    >
                        <LockIcon sx={{ fontSize: "18px" }} />
                    </Box>
                    {editingId ? "Edit Permission" : "Create New Permission"}
                </DialogTitle>

                <DialogContent sx={{ py: 3 }}>
                    <TextField
                        autoFocus
                        label="Permission Name"
                        value={editingId ? editingName : name}
                        onChange={(e) =>
                            editingId ? setEditingName(e.target.value) : setName(e.target.value)
                        }
                        fullWidth
                        placeholder="e.g., user.create, user.edit, user.delete"
                        sx={{
                            "& .MuiOutlinedInput-root": {
                                borderRadius: "10px",
                            },
                        }}
                        onKeyPress={(e) => {
                            if (e.key === "Enter") {
                                handleSubmit()
                            }
                        }}
                    />

                    <Typography
                        sx={{
                            fontSize: "12px",
                            color: "#7a8494",
                            mt: 2,
                        }}
                    >
                        Use dot notation for hierarchical permissions (e.g., resource.action)
                    </Typography>
                </DialogContent>

                <DialogActions sx={{ p: 2, gap: 1 }}>
                    <Button
                        onClick={handleCloseDialog}
                        sx={{
                            color: "#7a8494",
                            borderRadius: "8px",
                            textTransform: "none",
                            fontSize: "14px",
                            fontWeight: 600,
                            "&:hover": {
                                backgroundColor: "rgba(122, 132, 148, 0.08)",
                            },
                        }}
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSubmit}
                        variant="contained"
                        sx={{
                            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                            borderRadius: "8px",
                            textTransform: "none",
                            fontSize: "14px",
                            fontWeight: 600,
                            boxShadow: "0 4px 15px rgba(102, 126, 234, 0.3)",
                            transition: "all 0.2s ease",
                            "&:hover": {
                                transform: "translateY(-2px)",
                                boxShadow: "0 6px 20px rgba(102, 126, 234, 0.4)",
                            },
                        }}
                    >
                        {editingId ? "Update" : "Create"}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <Dialog
                open={deleteConfirmOpen}
                onClose={() => setDeleteConfirmOpen(false)}
                maxWidth="xs"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: "16px",
                        border: "1px solid #e8ecf1",
                    },
                }}
            >
                <DialogTitle
                    sx={{
                        fontSize: "18px",
                        fontWeight: 700,
                        color: "#1a1a1a",
                    }}
                >
                    Confirm Delete
                </DialogTitle>

                <DialogContent sx={{ py: 2 }}>
                    <Typography sx={{ color: "#7a8494", fontSize: "14px" }}>
                        Are you sure you want to delete this permission? This action cannot be undone.
                    </Typography>
                </DialogContent>

                <DialogActions sx={{ p: 2, gap: 1 }}>
                    <Button
                        onClick={() => setDeleteConfirmOpen(false)}
                        sx={{
                            color: "#7a8494",
                            borderRadius: "8px",
                            textTransform: "none",
                            fontSize: "14px",
                            fontWeight: 600,
                            "&:hover": {
                                backgroundColor: "rgba(122, 132, 148, 0.08)",
                            },
                        }}
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleDeleteConfirm}
                        variant="contained"
                        sx={{
                            background: "linear-gradient(135deg, #f5576c 0%, #ff8e53 100%)",
                            borderRadius: "8px",
                            textTransform: "none",
                            fontSize: "14px",
                            fontWeight: 600,
                            boxShadow: "0 4px 15px rgba(245, 87, 108, 0.3)",
                            transition: "all 0.2s ease",
                            "&:hover": {
                                transform: "translateY(-2px)",
                                boxShadow: "0 6px 20px rgba(245, 87, 108, 0.4)",
                            },
                        }}
                    >
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    )
}

export default Permissions