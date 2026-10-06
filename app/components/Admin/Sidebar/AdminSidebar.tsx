/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { FC, JSX, useState } from "react";
import { ProSidebar, Menu, MenuItem } from "react-pro-sidebar";
import { Box, Typography, IconButton } from "@mui/material";
import "react-pro-sidebar/dist/css/styles.css";
import {
  HomeOutlinedIcon,
  ArrowForwardIosOutlinedIcon,
  ArrowBackIosOutlinedIcon,
  PeopleOutlineOutlinedIcon,
  ReceiptOutlinedIcon,
  BarChartOutlinedIcon,
  MapOutlinedIcon,
  GroupsIcon,
  VideoCallIcon,
  QuizIcon,
  WysiwygIcon,
  ManageHistoryIcon,
  SettingsIcon,
  ExitToAppIcon,
} from "./Icon";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import avatarDefault from '../../../../public/assets/avatar.webp';
import logo from "@/app/logo.png";
import { useUser } from "@clerk/nextjs";
import { useLogout } from "@/app/hooks/useLogout";

interface itemProps {
  title: string;
  to: string;
  icon: JSX.Element;
  isCollapsed?: boolean;
  // Extra path prefixes that should also count as "on this section" - e.g.
  // an edit-course page reached from the Live Courses list should still
  // show Live Courses as active, since that's where the admin came from.
  activePaths?: string[];
}

const Item: FC<itemProps> = ({ title, to, icon, isCollapsed, activePaths }) => {
  const pathname = usePathname();
  const active =
    pathname === to || (activePaths?.some((path) => pathname.startsWith(path)) ?? false);

  return (
    <MenuItem active={active} icon={icon}>
      {!isCollapsed && (
        <Typography className="!text-[13px] !font-medium">{title}</Typography>
      )}
      <Link href={to} />
    </MenuItem>
  );
};

const AdminSidebar = () => {
  const { user: clerkUser } = useUser();
  const logOutHandler = useLogout();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const avatarUrl = clerkUser?.imageUrl || avatarDefault;
  const userName = clerkUser?.fullName || clerkUser?.primaryEmailAddress?.emailAddress?.split("@")[0] || "";
  const userRole = (clerkUser?.publicMetadata?.role as string) || "Admin";

  return (
    <Box
      sx={{
        width: isCollapsed ? "68px !important" : "220px !important",
        minWidth: isCollapsed ? "68px !important" : "220px !important",
        transition: "width 0.25s ease !important",
        flexShrink: 0,
        "& .pro-sidebar": {
          width: isCollapsed ? "68px !important" : "220px !important",
          minWidth: isCollapsed ? "68px !important" : "220px !important",
          transition: "width 0.25s ease !important",
          boxShadow: "none !important",
        },
        "& .pro-sidebar-inner": {
          background: "#ffffff !important",
          borderRight: "1px solid #e5e7eb !important",
          boxShadow: "none !important",
        },
        "& .pro-icon-wrapper": {
          backgroundColor: "transparent !important",
          minWidth: "30px !important",
          width: "30px !important",
          marginRight: isCollapsed ? "0 !important" : "10px !important",
          transition: "none !important",
          transform: "none !important",
        },
        "& .pro-icon-wrapper svg": {
          transition: "none !important",
          transform: "none !important",
        },
        "& .pro-item-content": {
          display: isCollapsed ? "none !important" : "block !important",
        },
        "& .pro-inner-item:hover": {
          color: "#8f9785 !important",
          backgroundColor: "rgba(143, 151, 133, 0.06) !important",
          borderRadius: "8px",
          transform: "none !important",
        },
        "& .logo-header-item .pro-inner-item:hover": {
          backgroundColor: "transparent !important",
          color: "inherit !important",
        },
        "& .pro-menu-item.active": {
          color: "#8f9785 !important",
          backgroundColor: "rgba(143, 151, 133, 0.1) !important",
          borderRadius: "8px",
        },
        "& .pro-inner-item": {
          padding: isCollapsed ? "3px 0 !important" : "3px 14px 3px 12px !important",
          justifyContent: isCollapsed ? "center !important" : "flex-start !important",
          opacity: 1,
          color: "#1c1b1b !important",
          height: "36px !important",
          display: "flex !important",
          alignItems: "center !important",
          transition: "background-color 0.2s ease, color 0.2s ease !important",
          transform: "none !important",
        },
      }}
      className="bg-white shadow-none"
    >
      <ProSidebar
        collapsed={isCollapsed}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: "100vh",
          width: isCollapsed ? "68px" : "220px",
          boxShadow: "none",
          zIndex: 40,
        }}
      >
        <Menu iconShape="square">
          <MenuItem
            onClick={() => setIsCollapsed(!isCollapsed)}
            icon={isCollapsed ? <ArrowForwardIosOutlinedIcon style={{ fontSize: "14px" }} /> : undefined}
            style={{ margin: "6px 0 6px 0" }}
            className="logo-header-item"
          >
            {!isCollapsed && (
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                ml="4px"
              >
                <Link href="/" className="flex items-center">
                  <Image
                    src={logo}
                    alt="LearnNexus"
                    width={105}
                    height={26}
                    priority
                    className="h-6 w-auto object-contain"
                  />
                </Link>
                <IconButton onClick={() => setIsCollapsed(!isCollapsed)} size="small" aria-label="Toggle sidebar">
                  <ArrowBackIosOutlinedIcon style={{ fontSize: "14px" }} className="text-[#1c1b1b]" />
                </IconButton>
              </Box>
            )}
          </MenuItem>

          <Box paddingLeft={isCollapsed ? undefined : "5%"}>
            <Item
              title="Dashboard"
              to="/admin"
              icon={<HomeOutlinedIcon />}
              isCollapsed={isCollapsed}
            />

            <Typography
              variant="h5"
              className="!text-[11px] text-[#9ca3af] uppercase tracking-wider !font-[700]"
              sx={{ m: "10px 0 2px 12px" }}
            >
              {!isCollapsed && "Data"}
            </Typography>
            <Item
              title="Users"
              to="/admin/users"
              icon={<PeopleOutlineOutlinedIcon />}
              isCollapsed={isCollapsed}
            />
            <Item
              title="Invoices"
              to="/admin/invoices"
              icon={<ReceiptOutlinedIcon />}
              isCollapsed={isCollapsed}
            />

            <Typography
              variant="h5"
              className="!text-[11px] text-[#9ca3af] uppercase tracking-wider !font-[700]"
              sx={{ m: "10px 0 2px 12px" }}
            >
              {!isCollapsed && "Content"}
            </Typography>
            <Item
              title="Live Courses"
              to="/admin/courses"
              icon={<VideoCallIcon />}
              isCollapsed={isCollapsed}
              activePaths={["/admin/edit-course", "/admin/create-course"]}
            />

            <Typography
              variant="h5"
              className="!text-[11px] text-[#9ca3af] uppercase tracking-wider !font-[700]"
              sx={{ m: "10px 0 2px 12px" }}
            >
              {!isCollapsed && "Customization"}
            </Typography>
            <Item
              title="FAQ"
              to="/admin/faq"
              icon={<QuizIcon />}
              isCollapsed={isCollapsed}
            />
            <Item
              title="Categories"
              to="/admin/categories"
              icon={<WysiwygIcon />}
              isCollapsed={isCollapsed}
            />

            <Typography
              variant="h5"
              className="!text-[11px] text-[#9ca3af] uppercase tracking-wider !font-[700]"
              sx={{ m: "10px 0 2px 12px" }}
            >
              {!isCollapsed && "Educators"}
            </Typography>
            <Item
              title="Manage Educators"
              to="/admin/team"
              icon={<GroupsIcon />}
              isCollapsed={isCollapsed}
            />

            {/* Analytics sub-items temporarily disabled -- pending redesign.
                Re-enable by uncommenting once the new design is ready. */}
            <Typography
              variant="h5"
              className="!text-[11px] text-[#9ca3af] uppercase tracking-wider !font-[700]"
              sx={{ m: "10px 0 2px 12px" }}
            >
              {!isCollapsed && (
                <span className="inline-flex items-center gap-1.5 opacity-50 cursor-not-allowed">
                  Analytics
                  <span className="!text-[9px] !normal-case !font-[600] tracking-normal bg-gray-200 text-gray-500 rounded px-1.5 py-0.5">
                    Soon
                  </span>
                </span>
              )}
            </Typography>
            {false && (
              <>
                <Item
                  title="Courses Analytics"
                  to="/admin/courses-analytics"
                  icon={<BarChartOutlinedIcon />}
                  isCollapsed={isCollapsed}
                />
                <Item
                  title="Orders Analytics"
                  to="/admin/orders-analytics"
                  icon={<MapOutlinedIcon />}
                  isCollapsed={isCollapsed}
                />
                <Item
                  title="Users Analytics"
                  to="/admin/users-analytics"
                  icon={<ManageHistoryIcon />}
                  isCollapsed={isCollapsed}
                />
              </>
            )}

            <Typography
              variant="h5"
              className="!text-[11px] text-[#9ca3af] uppercase tracking-wider !font-[700]"
              sx={{ m: "10px 0 2px 12px" }}
            >
              {!isCollapsed && ""}
            </Typography>
            {/* A real action, not a link -- there is no /logout route. */}
            <MenuItem icon={<ExitToAppIcon />} onClick={logOutHandler}>
              {!isCollapsed && (
                <Typography className="!text-[13px] !font-medium">Logout</Typography>
              )}
            </MenuItem>
          </Box>
        </Menu>
      </ProSidebar>
    </Box>
  );
};

export default AdminSidebar;
