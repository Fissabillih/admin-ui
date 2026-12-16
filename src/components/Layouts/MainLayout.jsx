import React from "react";
import Logo from "../Elements/Logo";
import Input from "../Elements/Input";

function MainLayout(props) {
  const { children } = props;

  return (
    <>
      <div className="flex h-screen overflow-hidden">
        {/* ===== ASIDE / SIDEBAR ===== */}
        <aside
          className="bg-defaultBlack w-28 sm:w-64 text-special-bg2
            flex flex-col justify-between px-7 py-12 shrink-0 h-screen overflow-y-auto"
        >
          {/* Top: Logo + Nav */}
          <div>
            <div className="mb-10">
              <Logo variant="secondary" />
            </div>
            <nav>
              {/* Overview */}
              <div className="flex hover:bg-special-bg3 hover:text-white px-4 py-3 rounded-md">
                <div className="mx-auto sm:mx-0">O</div>
                <div className="ms-3 hidden sm:block">Overview</div>
              </div>
              {/* Balances */}
              <div className="flex hover:bg-special-bg3 hover:text-white px-4 py-3 rounded-md">
                <div className="mx-auto sm:mx-0">B</div>
                <div className="ms-3 hidden sm:block">Balances</div>
              </div>
              {/* Transactions */}
              <div className="flex hover:bg-special-bg3 hover:text-white px-4 py-3 rounded-md">
                <div className="mx-auto sm:mx-0">T</div>
                <div className="ms-3 hidden sm:block">Transactions</div>
              </div>
            </nav>
          </div>

          {/* Bottom: Logout + User Info */}
          <div>
            {/* Logout */}
            <div className="flex bg-special-bg3 text-white px-4 py-3 rounded-md">
              <div className="mx-auto sm:mx-0">L</div>
              <div className="ms-3 hidden sm:block">Logout</div>
            </div>

            {/* Divider */}
            <div className="border my-10 border-b-special-bg"></div>

            {/* User Info */}
            <div className="flex justify-between items-center">
              <div>Avatar</div>
              <div className="hidden sm:block">
                Username
                <br />
                View Profile
              </div>
              <div className="hidden sm:block">icon</div>
            </div>
          </div>
        </aside>

        {/* ===== RIGHT SIDE ===== */}
        <div className="bg-special-mainBg flex-1 flex flex-col h-screen overflow-y-auto">
          {/* Header */}
          <header className="border border-b border-gray-05 px-6 py-7 flex justify-between items-center">
            {/* Left: Username + Date */}
            <div className="flex items-center">
              <div className="font-bold text-2xl me-6">Username</div>
              <div className="text-gray-03 hidden sm:block">May 19, 2023</div>
            </div>
            {/* Right: Icon + Search */}
            <div className="flex items-center">
              <div className="me-10">icon</div>
              <Input backgroundColor="bg-white" border="border-white" />
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 px-6 py-4">{children}</main>
        </div>
      </div>
    </>
  );
}

export default MainLayout;
