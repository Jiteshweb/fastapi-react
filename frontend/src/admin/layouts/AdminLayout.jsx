import { Outlet, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../AuthContext";
import { useState, useEffect } from "react";
import {
    Box,
    Drawer,
    AppBar,
    Toolbar,
    Typography,
    IconButton,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Avatar,
    Menu,
    MenuItem,
    Divider,
    Tooltip,
    Badge,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";

import MenuIcon from "@mui/icons-material/Menu";
import SecurityIcon from "@mui/icons-material/Security";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import DashboardIcon from "@mui/icons-material/Dashboard";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import NotificationsIcon from "@mui/icons-material/Notifications";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LockIcon from "@mui/icons-material/Lock";
import GroupsIcon from "@mui/icons-material/Groups";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import PublicIcon from '@mui/icons-material/Public';

const drawerWidth = 280;
const collapsedWidth = 80;

function AdminLayout() {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const theme = useTheme();
    const location = useLocation();
    const [open, setOpen] = useState(true);
    const [anchorEl, setAnchorEl] = useState(null);
    const [expandedGroup, setExpandedGroup] = useState(null);

    const handleProfileMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleProfileMenuClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        logout();
        navigate("/login");
        handleProfileMenuClose();
    };
    const handleWebsite = () => {
        navigate("/");
    };

    const toggleGroup = (group) => {
        setExpandedGroup(expandedGroup === group ? null : group);
    };

    const menuGroups = [
        {
            id: "main",
            label: "Main",
            items: [
                { to: "/admin/dashboard", label: "Dashboard", icon: <DashboardIcon /> },
            ],
        },
        {
            id: "access-control",
            label: "Access Control",
            items: [
                { to: "/admin/roles", label: "Roles", icon: <AdminPanelSettingsIcon /> },
                { to: "/admin/permissions", label: "Permissions", icon: <SecurityIcon /> },
                { to: "/admin/users", label: "Users", icon: <GroupsIcon /> },
            ],
        },
        {
            id: "assignments",
            label: "Assignments",
            items: [
                { to: "/admin/assign-permission", label: "Assign Permissions", icon: <LockIcon /> },
                { to: "/admin/assign-role", label: "Assign Roles", icon: <AdminPanelSettingsIcon /> },
            ],
        },
        {
            id: "system",
            label: "System",
            items: [
                { to: "/admin/settings", label: "Settings", icon: <SettingsIcon /> },
            ],
        },
    ];

    return (
        <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f5f7fa" }}>
            {/* AppBar */}
            <AppBar
                position="fixed"
                elevation={0}
                sx={{
                    width: `calc(100% - ${open ? drawerWidth : collapsedWidth}px)`,
                    ml: `${open ? drawerWidth : collapsedWidth}px`,
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    background: "linear-gradient(135deg, #ffffff 0%, #fafbfc 100%)",
                    borderBottom: "1px solid #e8ecf1",
                    backdropFilter: "blur(10px)",
                    boxShadow: "0 2px 12px rgba(0, 0, 0, 0.04)",
                }}
            >
                <Toolbar sx={{ px: 3, height: 70, justifyContent: "space-between" }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <IconButton
                            color="inherit"
                            onClick={() => setOpen(!open)}
                            sx={{
                                color: "#1a1a1a",
                                transition: "all 0.3s ease",
                                "&:hover": {
                                    bgcolor: "rgba(26, 26, 26, 0.08)",
                                    transform: "scale(1.05)",
                                },
                            }}
                        >
                            <MenuIcon />
                        </IconButton>

                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1.5,
                            }}
                        >
                            <Box
                                sx={{
                                    width: 36,
                                    height: 36,
                                    borderRadius: "10px",
                                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontWeight: 700,
                                    color: "white",
                                    fontSize: "18px",
                                    boxShadow: "0 4px 15px rgba(102, 126, 234, 0.3)",
                                }}
                            >
                                ⚡
                            </Box>
                            <Typography
                                variant="h6"
                                sx={{
                                    fontWeight: 700,
                                    letterSpacing: "-0.5px",
                                    color: "#1a1a1a",
                                    fontSize: "20px",
                                }}
                            >
                                AdminHub
                            </Typography>
                        </Box>
                    </Box>

                    {/* Right Side Actions */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        {/* Notifications */}
                        <Tooltip title="Notifications">
                            <IconButton
                                sx={{
                                    color: "#1a1a1a",
                                    "&:hover": {
                                        bgcolor: "rgba(26, 26, 26, 0.08)",
                                    },
                                }}
                            >
                                <Badge badgeContent={3} color="error">
                                    <NotificationsIcon />
                                </Badge>
                            </IconButton>
                        </Tooltip>

                        <Divider orientation="vertical" flexItem sx={{ my: 1, mx: 0.5 }} />

                        {/* Profile Menu */}
                        <Tooltip title="Profile">
                            <Box
                                onClick={handleProfileMenuOpen}
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1.5,
                                    px: 1.5,
                                    py: 0.75,
                                    borderRadius: "12px",
                                    cursor: "pointer",
                                    transition: "all 0.2s ease",
                                    "&:hover": {
                                        bgcolor: "rgba(26, 26, 26, 0.08)",
                                    },
                                }}
                            >
                                <Avatar
                                    sx={{
                                        width: 36,
                                        height: 36,
                                        background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
                                        fontWeight: 700,
                                        fontSize: "14px",
                                    }}
                                >
                                    AD
                                </Avatar>
                                <Box sx={{ display: { xs: "none", sm: "flex" }, flexDirection: "column" }}>
                                    <Typography sx={{ fontSize: "13px", fontWeight: 600, color: "#1a1a1a" }}>
                                        Admin
                                    </Typography>
                                    <Typography sx={{ fontSize: "11px", color: "#7a8494" }}>
                                        Administrator
                                    </Typography>
                                </Box>
                                <KeyboardArrowDownIcon sx={{ fontSize: "18px", color: "#7a8494" }} />
                            </Box>
                        </Tooltip>

                        <Menu
                            anchorEl={anchorEl}
                            open={Boolean(anchorEl)}
                            onClose={handleProfileMenuClose}
                            PaperProps={{
                                sx: {
                                    mt: 1.5,
                                    borderRadius: "12px",
                                    border: "1px solid #e8ecf1",
                                    boxShadow: "0 10px 40px rgba(0, 0, 0, 0.08)",
                                    "& .MuiMenuItem-root": {
                                        fontSize: "14px",
                                        transition: "all 0.2s ease",
                                    },
                                },
                            }}
                        >
                            <MenuItem disabled sx={{ opacity: 0.6 }}>
                                <Typography variant="caption" sx={{ color: "#7a8494" }}>
                                    admin@company.com
                                </Typography>
                            </MenuItem>
                            <Divider sx={{ my: 0.5 }} />
                            <MenuItem onClick={handleProfileMenuClose}>
                                <SettingsIcon sx={{ mr: 1.5, fontSize: "18px" }} />
                                Settings
                            </MenuItem>
                            <MenuItem onClick={handleWebsite}>
                                <PublicIcon sx={{ mr: 1.5, fontSize: "18px" }} />
                                Website
                            </MenuItem>
                            <MenuItem onClick={handleLogout} sx={{ color: "#f5576c" }}>
                                <LogoutIcon sx={{ mr: 1.5, fontSize: "18px" }} />
                                Logout
                            </MenuItem>
                        </Menu>
                    </Box>
                </Toolbar>
            </AppBar>

            {/* Sidebar Drawer */}
            <Drawer
                variant="permanent"
                sx={{
                    width: open ? drawerWidth : collapsedWidth,
                    [`& .MuiDrawer-paper`]: {
                        width: open ? drawerWidth : collapsedWidth,
                        transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                        overflowX: "hidden",
                        bgcolor: "#ffffff",
                        border: "none",
                        borderRight: "1px solid #e8ecf1",
                        boxShadow: "2px 0 8px rgba(0, 0, 0, 0.02)",
                    },
                }}
            >
                {/* Drawer Header */}
                <Toolbar sx={{ height: 70, display: "flex", alignItems: "center" }}>
                    {open && (
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, width: "100%" }}>
                            <Box
                                sx={{
                                    width: 32,
                                    height: 32,
                                    borderRadius: "8px",
                                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontWeight: 700,
                                    color: "white",
                                    fontSize: "16px",
                                }}
                            >
                                ⚡
                            </Box>
                            <Typography
                                sx={{
                                    fontWeight: 700,
                                    fontSize: "18px",
                                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                    backgroundClip: "text",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    letterSpacing: "-0.5px",
                                }}
                            >
                                Admin
                            </Typography>
                        </Box>
                    )}
                </Toolbar>

                <Divider sx={{ borderColor: "#e8ecf1" }} />

                {/* Navigation Items */}
                <List sx={{ p: 2, display: "flex", flexDirection: "column", gap: 1.5 }}>
                    {menuGroups.map((group) => (
                        <Box key={group.id}>
                            {open && (
                                <Box
                                    onClick={() => toggleGroup(group.id)}
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        px: 1.5,
                                        py: 1,
                                        cursor: "pointer",
                                        transition: "all 0.2s ease",
                                        userSelect: "none",
                                        "&:hover": {
                                            color: "#667eea",
                                        },
                                    }}
                                >
                                    <Typography
                                        sx={{
                                            fontSize: "11px",
                                            fontWeight: 700,
                                            textTransform: "uppercase",
                                            letterSpacing: "0.8px",
                                            color: "#7a8494",
                                            transition: "color 0.2s ease",
                                        }}
                                    >
                                        {group.label}
                                    </Typography>
                                    <ChevronRightIcon
                                        sx={{
                                            fontSize: "16px",
                                            transition: "transform 0.2s ease",
                                            transform:
                                                expandedGroup === group.id ? "rotate(90deg)" : "rotate(0deg)",
                                        }}
                                    />
                                </Box>
                            )}

                            {(expandedGroup === group.id || !open) && (
                                <Box
                                    sx={{
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: 0.5,
                                        animation: open ? "slideIn 0.2s ease" : "none",
                                        "@keyframes slideIn": {
                                            from: {
                                                opacity: 0,
                                                transform: "translateY(-8px)",
                                            },
                                            to: {
                                                opacity: 1,
                                                transform: "translateY(0)",
                                            },
                                        },
                                    }}
                                >
                                    {group.items.map((item) => (
                                        <NavItem
                                            key={item.to}
                                            to={item.to}
                                            label={item.label}
                                            icon={item.icon}
                                            open={open}
                                            isActive={location.pathname === item.to}
                                        />
                                    ))}
                                </Box>
                            )}

                            {open && group !== menuGroups[menuGroups.length - 1] && (
                                <Divider sx={{ my: 1.5, borderColor: "#f0f2f5" }} />
                            )}
                        </Box>
                    ))}
                </List>

                {/* Footer Info */}
                {open && (
                    <Box
                        sx={{
                            position: "absolute",
                            bottom: 0,
                            left: 0,
                            right: 0,
                            p: 2,
                            borderTop: "1px solid #e8ecf1",
                            bgcolor: "#fafbfc",
                        }}
                    >
                        <Box
                            sx={{
                                p: 2,
                                borderRadius: "12px",
                                bgcolor: "rgba(102, 126, 234, 0.08)",
                                border: "1px solid rgba(102, 126, 234, 0.15)",
                                textAlign: "center",
                            }}
                        >
                            <Typography sx={{ fontSize: "12px", color: "#667eea", fontWeight: 600 }}>
                                v1.0.0
                            </Typography>
                            <Typography sx={{ fontSize: "11px", color: "#7a8494", mt: 0.5 }}>
                                Enterprise Edition
                            </Typography>
                        </Box>
                    </Box>
                )}
            </Drawer>

            {/* Main Content */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    width: `calc(100% - ${open ? drawerWidth : collapsedWidth}px)`,
                    transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                <Toolbar sx={{ height: 70 }} />
                <Box sx={{ flex: 1, p: 3, overflow: "auto" }}>
                    <Outlet />
                </Box>
            </Box>
        </Box>
    );
}

function NavItem({ to, label, icon, open, isActive }) {
    return (
        <NavLink
            to={to}
            style={{
                textDecoration: "none",
                color: "inherit",
            }}
        >
            <Tooltip title={!open ? label : ""} placement="right">
                <ListItemButton
                    sx={{
                        borderRadius: "10px",
                        py: 1.2,
                        px: 1.5,
                        transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                        position: "relative",
                        overflow: "hidden",
                        background: isActive ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" : "transparent",
                        color: isActive ? "white" : "#3d4454",
                        "&::before": {
                            content: '""',
                            position: "absolute",
                            top: 0,
                            left: "-100%",
                            width: "100%",
                            height: "100%",
                            background: "rgba(255, 255, 255, 0.1)",
                            transition: "left 0.3s ease",
                        },
                        "&:hover": {
                            background: isActive
                                ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                                : "rgba(102, 126, 234, 0.08)",
                            color: isActive ? "white" : "#667eea",
                            "&::before": {
                                left: "100%",
                            },
                        },
                    }}
                >
                    <ListItemIcon
                        sx={{
                            minWidth: 40,
                            color: isActive ? "white" : "#667eea",
                            fontSize: "20px",
                        }}
                    >
                        {icon}
                    </ListItemIcon>

                    {open && (
                        <ListItemText
                            primary={label}
                            primaryTypographyProps={{
                                fontSize: "14px",
                                fontWeight: isActive ? 600 : 500,
                            }}
                        />
                    )}
                </ListItemButton>
            </Tooltip>
        </NavLink>
    );
}

export default AdminLayout;