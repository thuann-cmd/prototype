/* @ds-bundle: {"format":4,"namespace":"AccountKitDesignSystem_680868","components":[{"name":"AccountKitLogoHorizontal","sourcePath":"assets/logo/AccountKitLogoHorizontal.jsx"},{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"IconButton","sourcePath":"components/buttons/IconButton.jsx"},{"name":"ActionItem","sourcePath":"components/data-display/ActionItem.jsx"},{"name":"Avatar","sourcePath":"components/data-display/Avatar.jsx"},{"name":"AvatarGroup","sourcePath":"components/data-display/AvatarGroup.jsx"},{"name":"Badge","sourcePath":"components/data-display/Badge.jsx"},{"name":"BulkSelect","sourcePath":"components/data-display/BulkSelect.jsx"},{"name":"BulkAction","sourcePath":"components/data-display/BulkSelect.jsx"},{"name":"DotBadge","sourcePath":"components/data-display/DotBadge.jsx"},{"name":"FileType","sourcePath":"components/data-display/FileType.jsx"},{"name":"Progress","sourcePath":"components/data-display/Progress.jsx"},{"name":"Table","sourcePath":"components/data-display/Table.jsx"},{"name":"Tag","sourcePath":"components/data-display/Tag.jsx"},{"name":"Alert","sourcePath":"components/feedback/Alert.jsx"},{"name":"Drawer","sourcePath":"components/feedback/Drawer.jsx"},{"name":"EmptyState","sourcePath":"components/feedback/EmptyState.jsx"},{"name":"Modal","sourcePath":"components/feedback/Modal.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Calendar","sourcePath":"components/forms/Calendar.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Textarea","sourcePath":"components/forms/Textarea.jsx"},{"name":"AppShell","sourcePath":"components/layout/AppShell.jsx"},{"name":"Card","sourcePath":"components/layout/Card.jsx"},{"name":"Breadcrumb","sourcePath":"components/navigation/Breadcrumb.jsx"},{"name":"Dropdown","sourcePath":"components/navigation/Dropdown.jsx"},{"name":"Menu","sourcePath":"components/navigation/Menu.jsx"},{"name":"MenuItem","sourcePath":"components/navigation/Menu.jsx"},{"name":"MenuLabel","sourcePath":"components/navigation/Menu.jsx"},{"name":"MenuDivider","sourcePath":"components/navigation/Menu.jsx"},{"name":"NavBar","sourcePath":"components/navigation/NavBar.jsx"},{"name":"NavItem","sourcePath":"components/navigation/NavItem.jsx"},{"name":"Stepper","sourcePath":"components/navigation/Stepper.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"assets/logo/AccountKitLogoHorizontal.jsx":"4159fad4fc0c","components/buttons/Button.jsx":"a6f17aeffb8a","components/buttons/IconButton.jsx":"5ac57918eab5","components/data-display/ActionItem.jsx":"b16b33ad44b8","components/data-display/Avatar.jsx":"0998fd118fcf","components/data-display/AvatarGroup.jsx":"91367cca1e4f","components/data-display/Badge.jsx":"82702bb7a45d","components/data-display/BulkSelect.jsx":"ce08383a1df0","components/data-display/DotBadge.jsx":"d42e541cc754","components/data-display/FileType.jsx":"cf5e6034b64b","components/data-display/Progress.jsx":"ba40179a99ba","components/data-display/Table.jsx":"0f70a2db2ae4","components/data-display/Tag.jsx":"3e1573e62ca1","components/feedback/Alert.jsx":"f4463b61ea90","components/feedback/Drawer.jsx":"b2c7557dd3aa","components/feedback/EmptyState.jsx":"05736751d893","components/feedback/Modal.jsx":"d4a656b2e80d","components/feedback/Tooltip.jsx":"01d81c9e7308","components/forms/Calendar.jsx":"46217cfd1c2e","components/forms/Checkbox.jsx":"33fb557071a7","components/forms/Input.jsx":"7a8b6cd1eaa0","components/forms/Radio.jsx":"ff1259593894","components/forms/Select.jsx":"af0778bc7a93","components/forms/Switch.jsx":"d733ed355f7b","components/forms/Textarea.jsx":"3546fbe8d120","components/layout/AppShell.jsx":"0eff9d9e0afc","components/layout/Card.jsx":"3020d8c63a94","components/navigation/Breadcrumb.jsx":"09cf9ad4b31d","components/navigation/Dropdown.jsx":"64e80060fc93","components/navigation/Menu.jsx":"5548f65fb2e2","components/navigation/NavBar.jsx":"eef72a1931a8","components/navigation/NavItem.jsx":"2c48e0ccf624","components/navigation/Stepper.jsx":"5fd39811956d","components/navigation/Tabs.jsx":"49623ccc7a72","ui_kits/practice-app/screens.jsx":"b6c56d1ccb5f","ui_kits/practice-app/shell.jsx":"ad01840fe8eb"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.AccountKitDesignSystem_680868 = window.AccountKitDesignSystem_680868 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// assets/logo/AccountKitLogoHorizontal.jsx
try { (() => {
// figma node: 2455:84374 AccountKit - Logo - Horizontal (2 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "type=" + __venc(p.type);
function AccountKitLogoHorizontal(_p = {}) {
  const props = {
    ..._p,
    type: _p.type ?? "full"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 170,
      height: 32,
      overflow: "hidden",
      position: "relative",
      color: "rgb(101,45,255)",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 3,
      width: 170.001,
      height: 26,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 44.134,
      top: 4.416,
      width: 125.867,
      height: 17.19,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 15.308,
    height: 16.348,
    viewBox: "0 0 15.308 16.348",
    fill: "none",
    style: {
      position: "absolute",
      left: 0,
      top: 0.614,
      width: 15.308,
      height: 16.348
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0.001 15.938 C 0.034 15.799 0.077 15.662 0.129 15.529 C 0.175 15.405 0.221 15.291 0.258 15.19 L 6.19 0.42 C 6.227 0.315 6.29 0.222 6.374 0.149 C 6.426 0.098 6.489 0.059 6.558 0.033 C 6.627 0.008 6.7 -0.003 6.773 0.002 L 8.545 0.002 C 8.615 -0.004 8.684 0.005 8.75 0.027 C 8.816 0.05 8.876 0.087 8.926 0.135 C 8.991 0.205 9.048 0.282 9.096 0.365 L 9.459 1.223 L 15.271 15.763 C 15.275 15.802 15.281 15.84 15.29 15.878 C 15.299 15.924 15.305 15.97 15.308 16.016 C 15.308 16.236 15.147 16.347 14.826 16.347 L 12.659 16.347 C 12.526 16.355 12.394 16.319 12.282 16.246 C 12.184 16.164 12.108 16.058 12.062 15.938 L 11.865 15.433 C 11.727 15.079 11.585 14.73 11.447 14.377 C 11.309 14.023 11.171 13.67 11.038 13.307 L 4.248 13.307 C 4.055 13.821 3.871 14.303 3.692 14.753 C 3.513 15.203 3.362 15.598 3.238 15.938 C 3.202 16.06 3.125 16.167 3.021 16.241 C 2.917 16.315 2.791 16.352 2.664 16.347 L 0.465 16.347 C 0.348 16.351 0.232 16.324 0.129 16.269 C 0.089 16.245 0.056 16.212 0.034 16.171 C 0.011 16.131 0 16.085 0.001 16.039 C -0.002 16.005 0.001 15.971 0.01 15.938 L 0.001 15.938 Z M 7.659 4.194 C 7.264 5.208 6.869 6.255 6.475 7.343 C 6.08 8.431 5.689 9.474 5.29 10.479 L 9.978 10.479 L 7.654 4.194 L 7.659 4.194 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 12.052,
    height: 12.998,
    viewBox: "0 0 12.052 12.998",
    fill: "none",
    style: {
      position: "absolute",
      left: 15.919,
      top: 4.188,
      width: 12.052,
      height: 12.998
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 10.036 9.472 C 10.133 9.412 10.238 9.367 10.349 9.339 C 10.42 9.323 10.492 9.315 10.564 9.316 C 10.628 9.319 10.69 9.338 10.746 9.369 C 10.801 9.4 10.849 9.443 10.886 9.495 L 11.152 9.821 L 11.933 10.822 C 11.967 10.866 11.996 10.914 12.02 10.964 C 12.041 11.005 12.052 11.051 12.052 11.097 C 12.052 11.149 12.041 11.201 12.021 11.249 C 12 11.297 11.97 11.341 11.933 11.377 C 11.834 11.472 11.727 11.557 11.611 11.63 C 10.981 12.042 10.303 12.375 9.591 12.621 C 8.824 12.88 8.018 13.008 7.208 12.998 C 6.569 13 5.932 12.921 5.312 12.764 C 4.716 12.614 4.14 12.395 3.595 12.112 C 3.069 11.837 2.578 11.497 2.135 11.102 C 1.7 10.715 1.317 10.274 0.996 9.789 C 0.677 9.308 0.428 8.784 0.257 8.232 C 0.083 7.67 -0.003 7.085 0 6.497 C -0.001 5.91 0.085 5.327 0.257 4.766 C 0.428 4.214 0.677 3.69 0.996 3.209 C 1.317 2.724 1.7 2.283 2.135 1.896 C 2.578 1.501 3.069 1.161 3.595 0.886 C 4.711 0.305 5.95 0.001 7.208 0 C 7.991 -0.005 8.769 0.108 9.518 0.335 C 10.205 0.542 10.857 0.848 11.455 1.244 L 11.446 1.235 C 11.541 1.323 11.643 1.405 11.749 1.479 C 11.799 1.515 11.839 1.563 11.865 1.62 C 11.891 1.676 11.901 1.738 11.896 1.8 C 11.896 1.841 11.896 1.887 11.891 1.938 C 11.886 1.991 11.866 2.043 11.832 2.085 L 10.927 3.324 C 10.877 3.409 10.806 3.48 10.723 3.532 C 10.639 3.584 10.543 3.615 10.445 3.623 C 10.291 3.613 10.145 3.553 10.027 3.453 C 9.629 3.156 9.188 2.922 8.719 2.759 C 8.224 2.582 7.702 2.492 7.176 2.493 C 6.623 2.488 6.074 2.598 5.565 2.815 C 5.073 3.023 4.624 3.318 4.238 3.687 C 3.858 4.05 3.553 4.484 3.338 4.963 C 3.12 5.447 3.007 5.971 3.007 6.501 C 3.007 7.032 3.12 7.556 3.338 8.039 C 3.552 8.513 3.856 8.94 4.233 9.297 C 5.032 10.042 6.084 10.456 7.176 10.454 C 7.729 10.468 8.279 10.368 8.792 10.161 C 9.232 9.975 9.649 9.741 10.036 9.463 L 10.036 9.472 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 12.052,
    height: 12.998,
    viewBox: "0 0 12.052 12.998",
    fill: "none",
    style: {
      position: "absolute",
      left: 29.04,
      top: 4.188,
      width: 12.052,
      height: 12.998
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 10.036 9.472 C 10.133 9.412 10.238 9.367 10.349 9.339 C 10.42 9.323 10.492 9.315 10.564 9.316 C 10.628 9.319 10.69 9.338 10.746 9.369 C 10.801 9.4 10.849 9.443 10.886 9.495 L 11.152 9.821 L 11.933 10.822 C 11.967 10.866 11.996 10.914 12.02 10.964 C 12.041 11.005 12.052 11.051 12.052 11.097 C 12.052 11.149 12.041 11.201 12.021 11.249 C 12 11.297 11.97 11.341 11.933 11.377 C 11.834 11.472 11.727 11.557 11.611 11.63 C 10.981 12.042 10.303 12.375 9.591 12.621 C 8.824 12.88 8.018 13.008 7.208 12.998 C 6.569 13 5.932 12.921 5.312 12.764 C 4.716 12.614 4.14 12.395 3.595 12.112 C 3.069 11.837 2.578 11.497 2.135 11.102 C 1.7 10.715 1.317 10.274 0.996 9.789 C 0.677 9.308 0.428 8.784 0.257 8.232 C 0.083 7.67 -0.003 7.085 0 6.497 C -0.001 5.91 0.085 5.327 0.257 4.766 C 0.428 4.214 0.677 3.69 0.996 3.209 C 1.317 2.724 1.7 2.283 2.135 1.896 C 2.578 1.501 3.069 1.161 3.595 0.886 C 4.711 0.305 5.95 0.001 7.208 0 C 7.991 -0.005 8.769 0.108 9.518 0.335 C 10.205 0.542 10.857 0.848 11.455 1.244 L 11.446 1.235 C 11.541 1.323 11.643 1.405 11.749 1.479 C 11.799 1.515 11.839 1.563 11.865 1.62 C 11.891 1.676 11.901 1.738 11.896 1.8 C 11.896 1.841 11.896 1.887 11.891 1.938 C 11.886 1.991 11.866 2.043 11.832 2.085 L 10.927 3.324 C 10.877 3.409 10.806 3.48 10.723 3.532 C 10.639 3.584 10.543 3.615 10.445 3.623 C 10.291 3.613 10.145 3.553 10.027 3.453 C 9.629 3.156 9.188 2.922 8.719 2.759 C 8.224 2.582 7.702 2.492 7.176 2.493 C 6.623 2.488 6.074 2.598 5.565 2.815 C 5.073 3.023 4.624 3.318 4.238 3.687 C 3.858 4.05 3.553 4.484 3.338 4.963 C 3.12 5.447 3.007 5.971 3.007 6.501 C 3.007 7.032 3.12 7.556 3.338 8.039 C 3.552 8.513 3.856 8.94 4.233 9.297 C 5.032 10.042 6.084 10.456 7.176 10.454 C 7.729 10.468 8.279 10.368 8.792 10.161 C 9.232 9.975 9.649 9.741 10.036 9.463 L 10.036 9.472 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 14.440,
    height: 13.012,
    viewBox: "0 0 14.440 13.012",
    fill: "none",
    style: {
      position: "absolute",
      left: 42.226,
      top: 4.179,
      width: 14.44,
      height: 13.012
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 6.51 C -0.001 5.921 0.086 5.334 0.257 4.77 C 0.429 4.219 0.674 3.694 0.987 3.209 C 1.305 2.723 1.687 2.282 2.121 1.896 C 2.565 1.499 3.057 1.16 3.586 0.886 C 4.132 0.601 4.71 0.382 5.308 0.234 C 5.935 0.078 6.58 0 7.227 0 C 7.872 -0.002 8.515 0.076 9.141 0.234 C 9.739 0.383 10.317 0.602 10.863 0.886 C 11.389 1.16 11.878 1.5 12.318 1.896 C 12.752 2.283 13.133 2.724 13.452 3.209 C 13.77 3.692 14.016 4.217 14.182 4.77 C 14.356 5.334 14.443 5.921 14.439 6.51 C 14.441 7.098 14.354 7.683 14.182 8.246 C 14.011 8.794 13.765 9.316 13.452 9.798 C 13.132 10.282 12.751 10.723 12.318 11.111 C 11.876 11.507 11.387 11.848 10.863 12.125 C 10.318 12.413 9.74 12.632 9.141 12.777 C 7.882 13.09 6.566 13.09 5.308 12.777 C 4.71 12.627 4.133 12.408 3.586 12.125 C 3.057 11.85 2.565 11.509 2.121 11.111 C 1.689 10.723 1.308 10.282 0.987 9.798 C 0.67 9.318 0.424 8.796 0.257 8.246 C 0.083 7.684 -0.003 7.099 0 6.51 Z M 3.104 6.51 C 3.101 7.027 3.205 7.538 3.411 8.012 C 3.613 8.476 3.904 8.896 4.27 9.247 C 4.648 9.604 5.091 9.886 5.574 10.078 C 6.096 10.287 6.655 10.392 7.217 10.385 C 7.77 10.392 8.318 10.288 8.829 10.078 C 9.305 9.885 9.74 9.603 10.11 9.247 C 10.657 8.706 11.03 8.014 11.18 7.259 C 11.329 6.505 11.249 5.722 10.95 5.014 C 10.753 4.546 10.468 4.12 10.11 3.76 C 9.741 3.394 9.307 3.101 8.829 2.897 C 8.32 2.679 7.771 2.57 7.217 2.576 C 6.117 2.565 5.057 2.991 4.27 3.76 C 3.904 4.117 3.612 4.543 3.411 5.014 C 3.206 5.486 3.102 5.996 3.104 6.51 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 12.330,
    height: 12.757,
    viewBox: "0 0 12.330 12.757",
    fill: "none",
    style: {
      position: "absolute",
      left: 59.009,
      top: 4.274,
      width: 12.33,
      height: 12.757
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 12.325 0.612 L 12.325 11.424 C 12.334 11.648 12.331 11.871 12.316 12.094 C 12.297 12.22 12.241 12.336 12.155 12.43 C 12.002 12.544 11.813 12.6 11.622 12.586 L 10.236 12.586 C 10.148 12.593 10.06 12.58 9.978 12.549 C 9.896 12.517 9.823 12.467 9.763 12.402 C 9.659 12.283 9.586 12.139 9.552 11.984 L 9.432 11.08 C 9.257 11.314 9.054 11.525 8.826 11.709 C 8.564 11.923 8.275 12.104 7.968 12.246 C 7.604 12.414 7.222 12.538 6.829 12.618 C 6.349 12.715 5.859 12.761 5.369 12.756 C 4.579 12.77 3.794 12.627 3.06 12.333 C 2.425 12.076 1.853 11.684 1.384 11.185 C 0.925 10.69 0.573 10.106 0.351 9.468 C 0.114 8.783 -0.004 8.063 0.002 7.338 L 0.002 0.731 C -0.005 0.633 0.007 0.535 0.039 0.442 C 0.07 0.349 0.12 0.263 0.186 0.189 C 0.336 0.061 0.53 -0.005 0.727 0.006 L 2.399 0.006 C 2.608 -0.019 2.819 0.035 2.991 0.157 C 3.106 0.306 3.159 0.494 3.138 0.681 L 3.138 7.287 C 3.138 7.637 3.198 7.983 3.317 8.311 C 3.438 8.644 3.624 8.95 3.863 9.211 C 4.12 9.482 4.429 9.698 4.772 9.845 C 5.176 10.009 5.609 10.088 6.044 10.079 C 6.402 10.077 6.757 10.024 7.1 9.923 C 7.46 9.821 7.799 9.656 8.101 9.436 C 8.403 9.217 8.657 8.939 8.849 8.619 C 9.053 8.273 9.156 7.877 9.148 7.476 L 9.148 1.048 C 9.147 0.927 9.153 0.806 9.166 0.685 C 9.181 0.569 9.213 0.456 9.263 0.35 C 9.307 0.253 9.375 0.168 9.46 0.102 C 9.561 0.033 9.682 -0.001 9.804 0.006 L 11.622 0.006 C 11.814 -0.01 12.004 0.048 12.155 0.167 C 12.214 0.224 12.259 0.294 12.289 0.371 C 12.318 0.447 12.33 0.53 12.325 0.612 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 12.432,
    height: 12.756,
    viewBox: "0 0 12.432 12.756",
    fill: "none",
    style: {
      position: "absolute",
      left: 74.078,
      top: 4.215,
      width: 12.432,
      height: 12.756
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0.125 0.455 C 0.191 0.368 0.278 0.3 0.378 0.258 C 0.453 0.197 0.548 0.168 0.644 0.175 C 0.759 0.175 0.874 0.171 0.975 0.171 L 2.086 0.171 C 2.174 0.164 2.262 0.178 2.344 0.21 C 2.426 0.243 2.499 0.294 2.559 0.359 C 2.659 0.481 2.732 0.624 2.77 0.777 L 2.889 1.828 C 3.075 1.587 3.282 1.364 3.509 1.162 C 3.776 0.932 4.07 0.736 4.386 0.579 C 4.755 0.397 5.143 0.256 5.543 0.162 C 6.023 0.05 6.515 -0.004 7.008 0.001 C 7.798 -0.013 8.583 0.131 9.317 0.423 C 9.955 0.677 10.531 1.065 11.007 1.561 C 11.482 2.057 11.845 2.649 12.072 3.297 C 12.315 3.981 12.436 4.702 12.43 5.428 L 12.43 12.034 C 12.437 12.132 12.424 12.23 12.392 12.323 C 12.359 12.415 12.308 12.5 12.242 12.572 C 12.093 12.7 11.9 12.764 11.704 12.751 L 10.033 12.751 C 9.826 12.775 9.617 12.723 9.446 12.604 C 9.332 12.454 9.28 12.267 9.299 12.08 L 9.299 5.483 C 9.3 4.935 9.137 4.399 8.831 3.944 C 8.525 3.489 8.09 3.136 7.582 2.93 C 7.169 2.763 6.727 2.682 6.282 2.691 C 5.924 2.694 5.569 2.756 5.231 2.875 C 4.874 2.995 4.538 3.17 4.235 3.394 C 3.935 3.615 3.681 3.893 3.486 4.211 C 3.285 4.537 3.179 4.912 3.179 5.295 L 3.179 11.713 C 3.178 11.839 3.17 11.965 3.156 12.09 C 3.144 12.206 3.113 12.319 3.064 12.425 C 3.02 12.522 2.95 12.604 2.862 12.663 C 2.76 12.726 2.641 12.756 2.522 12.751 L 0.704 12.751 C 0.514 12.767 0.324 12.713 0.171 12.599 C 0.112 12.543 0.066 12.474 0.037 12.398 C 0.008 12.322 -0.004 12.24 0.001 12.158 L 0.001 0.758 C 0.01 0.647 0.057 0.541 0.135 0.46 L 0.125 0.455 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 7.186,
    height: 15.684,
    viewBox: "0 0 7.186 15.684",
    fill: "none",
    style: {
      position: "absolute",
      left: 87.925,
      top: 1.277,
      width: 7.186,
      height: 15.684
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 6.1 15.684 C 5.546 15.681 4.996 15.601 4.465 15.445 C 3.984 15.308 3.533 15.084 3.134 14.784 C 2.762 14.5 2.456 14.138 2.238 13.723 C 2.012 13.28 1.899 12.788 1.908 12.291 L 1.908 5.597 L 0.641 5.597 C 0.471 5.61 0.303 5.564 0.163 5.468 C 0.106 5.415 0.062 5.349 0.034 5.276 C 0.006 5.202 -0.005 5.124 0.002 5.046 L 0.002 3.627 C -0.005 3.552 0.005 3.476 0.033 3.405 C 0.061 3.335 0.106 3.272 0.163 3.223 C 0.306 3.134 0.473 3.093 0.641 3.104 L 1.908 3.104 C 1.908 2.755 1.908 2.406 1.912 2.057 C 1.917 1.708 1.917 1.364 1.917 1.01 C 1.914 0.951 1.925 0.892 1.949 0.838 C 1.973 0.784 2.009 0.736 2.055 0.698 C 2.182 0.604 2.325 0.536 2.477 0.496 C 2.601 0.455 2.753 0.409 2.927 0.354 C 3.102 0.298 3.285 0.243 3.473 0.188 C 3.662 0.133 3.841 0.092 4.02 0.055 C 4.164 0.022 4.312 0.003 4.461 0 C 4.69 0 4.837 0.055 4.906 0.17 C 4.982 0.306 5.018 0.46 5.012 0.615 C 5.012 1.033 5.011 1.446 5.007 1.859 C 5.002 2.273 5.002 2.686 5.002 3.104 L 6.586 3.104 C 6.744 3.093 6.901 3.141 7.027 3.237 C 7.082 3.291 7.124 3.356 7.151 3.428 C 7.178 3.501 7.189 3.578 7.183 3.655 L 7.183 5.004 C 7.192 5.087 7.182 5.17 7.155 5.249 C 7.128 5.327 7.084 5.399 7.027 5.459 C 6.903 5.559 6.745 5.608 6.586 5.597 L 5.002 5.597 L 5.002 7.474 C 5.002 7.704 5.002 7.915 5.007 8.113 C 5.011 8.31 5.012 8.526 5.012 8.755 L 5.012 10.638 C 5.012 10.652 5.01 10.666 5.007 10.679 C 5.007 10.693 5.002 10.707 5.002 10.72 L 5.002 12.02 C 4.971 12.359 5.074 12.696 5.287 12.961 C 5.414 13.067 5.561 13.148 5.72 13.197 C 5.878 13.247 6.045 13.265 6.21 13.25 C 6.277 13.247 6.345 13.259 6.407 13.284 C 6.47 13.31 6.526 13.348 6.573 13.397 C 6.66 13.495 6.708 13.623 6.706 13.755 L 6.706 15.133 C 6.71 15.207 6.697 15.281 6.67 15.35 C 6.642 15.419 6.599 15.481 6.545 15.532 C 6.42 15.635 6.261 15.685 6.1 15.674 L 6.1 15.684 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 14.357,
    height: 16.350,
    viewBox: "0 0 14.357 16.350",
    fill: "none",
    style: {
      position: "absolute",
      left: 97.623,
      top: 0.62,
      width: 14.357,
      height: 16.35
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 0.483 C -0.004 0.357 0.043 0.235 0.129 0.143 C 0.174 0.094 0.23 0.056 0.292 0.031 C 0.354 0.007 0.42 -0.004 0.487 0.001 L 2.723 0.001 C 2.781 0.001 2.838 0.012 2.893 0.033 C 2.956 0.055 3.013 0.089 3.063 0.134 C 3.114 0.18 3.159 0.232 3.196 0.29 C 3.232 0.35 3.252 0.418 3.251 0.488 L 3.251 7.026 L 9.426 0.345 C 9.47 0.252 9.538 0.171 9.622 0.112 C 9.707 0.052 9.805 0.016 9.908 0.006 L 13.058 0.006 C 13.255 0.006 13.356 0.052 13.356 0.139 C 13.34 0.229 13.293 0.31 13.223 0.368 L 7.41 7.136 L 14.192 15.905 C 14.275 15.995 14.332 16.106 14.357 16.226 C 14.357 16.309 14.279 16.346 14.127 16.346 L 10.78 16.346 C 10.678 16.335 10.579 16.299 10.495 16.239 C 10.41 16.18 10.343 16.099 10.298 16.006 L 5.124 9.413 L 3.251 11.351 L 3.251 15.864 C 3.251 16.185 3.076 16.346 2.723 16.346 L 0.487 16.346 C 0.421 16.355 0.355 16.349 0.292 16.328 C 0.229 16.307 0.172 16.272 0.125 16.225 C 0.079 16.179 0.043 16.121 0.022 16.059 C 0.001 15.996 -0.005 15.929 0.005 15.864 L 0.005 0.483 L 0 0.483 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 3.192,
    height: 16.956,
    viewBox: "0 0 3.192 16.956",
    fill: "none",
    style: {
      position: "absolute",
      left: 113.275,
      top: 0,
      width: 3.192,
      height: 16.956
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0.005 0.598 C 0.005 0.198 0.22 0.001 0.657 0.001 L 2.507 0.001 C 2.684 -0.007 2.859 0.044 3.003 0.148 C 3.066 0.202 3.117 0.271 3.149 0.348 C 3.182 0.426 3.196 0.509 3.191 0.593 L 3.191 2.076 C 3.187 2.236 3.125 2.39 3.016 2.508 C 2.954 2.576 2.877 2.629 2.791 2.664 C 2.705 2.699 2.613 2.715 2.521 2.71 L 0.67 2.71 C 0.23 2.71 0.009 2.498 0.009 2.072 L 0.009 0.589 L 0.005 0.598 Z M 0.005 4.982 C 0.002 4.903 0.016 4.824 0.044 4.75 C 0.073 4.676 0.115 4.608 0.17 4.551 C 0.234 4.49 0.31 4.443 0.393 4.413 C 0.476 4.383 0.564 4.37 0.652 4.376 L 2.479 4.376 C 2.564 4.376 2.648 4.391 2.727 4.422 C 2.81 4.45 2.886 4.494 2.952 4.551 C 3.017 4.606 3.072 4.671 3.117 4.744 C 3.162 4.815 3.184 4.898 3.182 4.982 L 3.182 16.364 C 3.182 16.759 2.952 16.956 2.488 16.956 L 0.661 16.956 C 0.22 16.956 0 16.759 0 16.364 L 0 4.982 L 0.005 4.982 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 7.186,
    height: 15.684,
    viewBox: "0 0 7.186 15.684",
    fill: "none",
    style: {
      position: "absolute",
      left: 118.681,
      top: 1.277,
      width: 7.186,
      height: 15.684
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 6.1 15.684 C 5.546 15.681 4.996 15.601 4.465 15.445 C 3.984 15.308 3.533 15.084 3.134 14.784 C 2.762 14.5 2.456 14.138 2.238 13.723 C 2.012 13.28 1.899 12.788 1.908 12.291 L 1.908 5.597 L 0.641 5.597 C 0.471 5.61 0.303 5.564 0.163 5.468 C 0.106 5.415 0.062 5.349 0.034 5.276 C 0.006 5.202 -0.005 5.124 0.002 5.046 L 0.002 3.627 C -0.005 3.552 0.005 3.476 0.033 3.405 C 0.061 3.335 0.106 3.272 0.163 3.223 C 0.306 3.134 0.473 3.093 0.641 3.104 L 1.908 3.104 C 1.908 2.755 1.908 2.406 1.912 2.057 C 1.917 1.708 1.917 1.364 1.917 1.01 C 1.914 0.951 1.926 0.892 1.949 0.838 C 1.973 0.784 2.009 0.736 2.055 0.698 C 2.182 0.604 2.325 0.536 2.477 0.496 C 2.601 0.455 2.753 0.409 2.927 0.354 C 3.102 0.298 3.285 0.243 3.473 0.188 C 3.662 0.133 3.841 0.092 4.02 0.055 C 4.164 0.022 4.312 0.003 4.461 0 C 4.69 0 4.837 0.055 4.906 0.17 C 4.982 0.306 5.018 0.46 5.012 0.615 C 5.012 1.033 5.012 1.446 5.007 1.859 C 5.002 2.273 5.002 2.686 5.002 3.104 L 6.586 3.104 C 6.744 3.093 6.901 3.141 7.027 3.237 C 7.082 3.291 7.124 3.356 7.151 3.428 C 7.178 3.501 7.189 3.578 7.183 3.655 L 7.183 5.004 C 7.192 5.087 7.182 5.17 7.155 5.249 C 7.128 5.327 7.084 5.399 7.027 5.459 C 6.903 5.559 6.745 5.608 6.586 5.597 L 5.002 5.597 L 5.002 7.474 C 5.002 7.704 5.002 7.915 5.007 8.113 C 5.012 8.31 5.012 8.526 5.012 8.755 L 5.012 10.638 C 5.012 10.652 5.01 10.666 5.007 10.679 C 5.007 10.693 5.002 10.707 5.002 10.72 L 5.002 12.02 C 4.971 12.359 5.074 12.696 5.287 12.961 C 5.414 13.067 5.561 13.148 5.72 13.197 C 5.878 13.247 6.045 13.265 6.21 13.25 C 6.277 13.247 6.345 13.259 6.407 13.284 C 6.47 13.31 6.526 13.348 6.573 13.397 C 6.66 13.495 6.708 13.623 6.706 13.755 L 6.706 15.133 C 6.71 15.207 6.697 15.281 6.67 15.35 C 6.642 15.419 6.599 15.481 6.545 15.532 C 6.42 15.635 6.261 15.685 6.1 15.674 L 6.1 15.684 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }))), /*#__PURE__*/React.createElement("svg", {
    width: 32.400,
    height: 26,
    viewBox: "0 0 32.400 26",
    fill: "none",
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      width: 32.4,
      height: 26
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 31.174 4.426 L 24.802 4.426 L 24.802 0 L 7.598 0 L 7.598 4.426 L 1.226 4.426 C 0.901 4.427 0.59 4.556 0.36 4.786 C 0.13 5.016 0.001 5.327 0 5.652 L 0 24.774 C 0.001 25.099 0.13 25.41 0.36 25.64 C 0.59 25.87 0.901 25.999 1.226 26 L 31.174 26 C 31.499 25.999 31.811 25.87 32.04 25.64 C 32.27 25.41 32.399 25.099 32.4 24.774 L 32.4 5.652 C 32.399 5.327 32.27 5.016 32.04 4.786 C 31.811 4.556 31.499 4.427 31.174 4.426 Z M 10.716 2.534 L 21.68 2.534 L 21.68 4.426 L 10.716 4.426 L 10.716 2.534 Z M 24.756 20.697 L 7.644 20.697 L 7.644 16.992 L 24.76 16.992 L 24.76 20.697 L 24.756 20.697 Z M 24.756 13.622 L 7.644 13.622 L 7.644 9.917 L 24.76 9.917 L 24.76 13.622 L 24.756 13.622 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }))));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 33,
      height: 32,
      overflow: "hidden",
      position: "relative",
      color: "rgb(255,255,255)",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 3,
      width: 32.4,
      height: 26,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 32.400,
    height: 26,
    viewBox: "0 0 32.400 26",
    fill: "none",
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      width: 32.4,
      height: 26
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 31.174 4.426 L 24.802 4.426 L 24.802 0 L 7.598 0 L 7.598 4.426 L 1.226 4.426 C 0.901 4.427 0.59 4.556 0.36 4.786 C 0.13 5.016 0.001 5.327 0 5.652 L 0 24.774 C 0.001 25.099 0.13 25.41 0.36 25.64 C 0.59 25.87 0.901 25.999 1.226 26 L 31.174 26 C 31.499 25.999 31.811 25.87 32.04 25.64 C 32.27 25.41 32.399 25.099 32.4 24.774 L 32.4 5.652 C 32.399 5.327 32.27 5.016 32.04 4.786 C 31.811 4.556 31.499 4.427 31.174 4.426 Z M 10.716 2.534 L 21.68 2.534 L 21.68 4.426 L 10.716 4.426 L 10.716 2.534 Z M 24.756 20.697 L 7.644 20.697 L 7.644 16.992 L 24.76 16.992 L 24.76 20.697 L 24.756 20.697 Z M 24.756 13.622 L 7.644 13.622 L 7.644 9.917 L 24.76 9.917 L 24.76 13.622 L 24.756 13.622 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }))));
  const __impls = {
    // figma: Type=Full
    "type=full": __body0,
    // figma: Type=Type2
    "type=type2": __body1
  };
  return (__impls[__vkey(props)] ?? __body0)();
}
Object.assign(__ds_scope, { AccountKitLogoHorizontal, __ds_default_assets_logo_AccountKitLogoHorizontal_15nyak7: AccountKitLogoHorizontal });
})(); } catch (e) { __ds_ns.__errors.push({ path: "assets/logo/AccountKitLogoHorizontal.jsx", error: String((e && e.message) || e) }); }

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit Button.
 * Token-driven; variants and states come from the button-* semantic tokens.
 */
function Button({
  variant = "primary",
  size = "md",
  iconLeft,
  iconRight,
  block = false,
  disabled = false,
  type = "button",
  className = "",
  children,
  ...rest
}) {
  const classes = ["ak-btn", `ak-btn--${variant}`, size !== "md" && `ak-btn--${size}`, block && "ak-btn--block", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    className: classes,
    disabled: disabled
  }, rest), iconLeft && /*#__PURE__*/React.createElement("span", {
    className: "ak-btn__icon"
  }, iconLeft), children != null && /*#__PURE__*/React.createElement("span", {
    className: "ak-btn__label"
  }, children), iconRight && /*#__PURE__*/React.createElement("span", {
    className: "ak-btn__icon"
  }, iconRight));
}
Object.assign(__ds_scope, { Button, __ds_default_components_buttons_Button_1babiwk: Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/buttons/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit IconButton — a square, icon-only control.
 * Pass an icon element (Iconoir <i> or inline SVG) as children.
 */
function IconButton({
  size = "md",
  tone = "gray",
  disabled = false,
  type = "button",
  className = "",
  "aria-label": ariaLabel,
  children,
  ...rest
}) {
  const classes = ["ak-iconbtn", `ak-iconbtn--${size}`, `ak-iconbtn--${tone}`, className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    className: classes,
    disabled: disabled,
    "aria-label": ariaLabel
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton, __ds_default_components_buttons_IconButton_za6yl: IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/data-display/ActionItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit ActionItem — a task / checklist row with a checkbox, title, meta,
 * optional drag handle and trailing content. `completed` strikes it through.
 */
function ActionItem({
  title,
  meta,
  checked = false,
  completed = false,
  draggable = false,
  onToggle,
  trailing,
  className = "",
  ...rest
}) {
  const classes = ["ak-actionitem", completed && "ak-actionitem--completed", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", _extends({
    className: classes
  }, rest), draggable && /*#__PURE__*/React.createElement("span", {
    className: "ak-actionitem__grip",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("i", {
    className: "iconoir-drag-hand-gesture"
  })), /*#__PURE__*/React.createElement("label", {
    className: "ak-checkbox"
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: checked || completed,
    onChange: onToggle
  }), /*#__PURE__*/React.createElement("span", {
    className: "ak-checkbox__box"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 12 12",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2.5 6.2 5 8.6 9.5 3.6",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "ak-actionitem__body"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ak-actionitem__title"
  }, title), meta && /*#__PURE__*/React.createElement("span", {
    className: "ak-actionitem__meta"
  }, meta)), trailing);
}
Object.assign(__ds_scope, { ActionItem, __ds_default_components_data_display_ActionItem_qyvbw3: ActionItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/ActionItem.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit Avatar — user or entity image with initials fallback and an
 * optional presence status dot.
 */
function Avatar({
  size = "md",
  src,
  alt = "",
  initials,
  status,
  square = false,
  className = "",
  style,
  ...rest
}) {
  const classes = ["ak-avatar", `ak-avatar--${size}`, square && "ak-avatar--square", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("span", _extends({
    className: classes,
    style: style
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    className: "ak-avatar__img",
    src: src,
    alt: alt
  }) : /*#__PURE__*/React.createElement("span", null, initials), status && /*#__PURE__*/React.createElement("span", {
    className: `ak-avatar__status ak-avatar__status--${status}`
  }));
}
Object.assign(__ds_scope, { Avatar, __ds_default_components_data_display_Avatar_1q90n9h: Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/data-display/AvatarGroup.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit AvatarGroup — overlapping stack of avatars with an optional
 * overflow "+N" chip. Pass Avatar children; `max` caps how many show.
 */
function AvatarGroup({
  max = 4,
  size = "sm",
  className = "",
  children,
  ...rest
}) {
  const items = React.Children.toArray(children);
  const shown = items.slice(0, max);
  const extra = items.length - shown.length;
  const dim = {
    xs: 24,
    sm: 32,
    md: 40,
    lg: 48,
    xl: 64
  }[size] || 32;
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ["ak-avatargroup", className].filter(Boolean).join(" ")
  }, rest), shown, extra > 0 && /*#__PURE__*/React.createElement("span", {
    className: "ak-avatargroup__more",
    style: {
      width: dim,
      height: dim,
      fontSize: dim < 32 ? 10 : 12
    }
  }, "+", extra));
}
Object.assign(__ds_scope, { AvatarGroup, __ds_default_components_data_display_AvatarGroup_bh7hci: AvatarGroup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/AvatarGroup.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit Badge — a compact numeric counter or status dot.
 * Use `dot` for a bare status indicator (no number).
 */
function Badge({
  color = "teal",
  size = "sm",
  dot = false,
  className = "",
  children,
  ...rest
}) {
  const classes = ["ak-badge", `ak-badge--${size}`, `ak-badge--${color}`, dot && "ak-badge--dot", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("span", _extends({
    className: classes
  }, rest), !dot && children);
}
Object.assign(__ds_scope, { Badge, __ds_default_components_data_display_Badge_nf1tp5: Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Badge.jsx", error: String((e && e.message) || e) }); }

// components/data-display/BulkSelect.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit BulkSelect — the floating action bar shown when table rows are
 * selected. `count` selected + a set of actions.
 */
function BulkSelect({
  count = 0,
  onClear,
  children,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ["ak-bulkbar", className].filter(Boolean).join(" "),
    role: "toolbar"
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "ak-bulkbar__count"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ak-bulkbar__num"
  }, count), " selected"), /*#__PURE__*/React.createElement("span", {
    className: "ak-bulkbar__divider"
  }), children, onClear && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    className: "ak-bulkbar__divider"
  }), /*#__PURE__*/React.createElement("button", {
    className: "ak-bulkbar__btn",
    onClick: onClear
  }, /*#__PURE__*/React.createElement("i", {
    className: "iconoir-xmark"
  }), " Clear")));
}
function BulkAction({
  icon,
  label,
  destructive = false,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    className: ["ak-bulkbar__btn", destructive && "ak-bulkbar__btn--destructive"].filter(Boolean).join(" ")
  }, rest), icon, label);
}
BulkSelect.Action = BulkAction;
Object.assign(__ds_scope, { BulkSelect, BulkAction, __ds_default_components_data_display_BulkSelect_12uieno: BulkSelect });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/BulkSelect.jsx", error: String((e && e.message) || e) }); }

// components/data-display/DotBadge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit DotBadge — a small status/presence dot with an optional label and
 * an optional team "ring" treatment (Badges/Dot/Team in the source).
 */
function DotBadge({
  status = "gray",
  team = false,
  label,
  className = "",
  style,
  ...rest
}) {
  const dotClasses = ["ak-dotbadge__dot", `ak-dotbadge__dot--${status}`, team && "ak-dotbadge__dot--team"].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("span", _extends({
    className: ["ak-dotbadge", className].filter(Boolean).join(" "),
    style: style
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: dotClasses
  }), label != null && /*#__PURE__*/React.createElement("span", {
    className: "ak-dotbadge__label"
  }, label));
}
Object.assign(__ds_scope, { DotBadge, __ds_default_components_data_display_DotBadge_eqqxj4: DotBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/DotBadge.jsx", error: String((e && e.message) || e) }); }

// components/data-display/FileType.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit FileType — a colour-coded document badge (page shape with a folded
 * corner) labelled by file type. Used in file lists, attachments and pickers.
 */
const TYPES = {
  pdf: {
    color: "rgb(231,0,11)",
    label: "PDF"
  },
  excel: {
    color: "rgb(0,166,62)",
    label: "XLS"
  },
  csv: {
    color: "rgb(0,130,54)",
    label: "CSV"
  },
  doc: {
    color: "rgb(21,94,239)",
    label: "DOC"
  },
  image: {
    color: "rgb(152,16,250)",
    label: "IMG"
  },
  generic: {
    color: "var(--gray-500)",
    label: ""
  }
};
function FileType({
  type = "generic",
  size = 40,
  label,
  className = "",
  style,
  ...rest
}) {
  if (type === "folder") return /*#__PURE__*/React.createElement(Folder, _extends({
    size: size,
    className: className,
    style: style
  }, rest));
  const t = TYPES[type] || TYPES.generic;
  const text = label ?? t.label;
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: size,
    height: size,
    viewBox: "0 0 40 40",
    className: className,
    style: style,
    role: "img",
    "aria-label": `${text || type} file`
  }, rest), /*#__PURE__*/React.createElement("path", {
    d: "M7.2 7.2C7.2 5.43 8.63 4 10.4 4H23.2L32.8 13.6V32.8C32.8 34.57 31.37 36 29.6 36H10.4C8.63 36 7.2 34.57 7.2 32.8V7.2Z",
    fill: t.color
  }), /*#__PURE__*/React.createElement("path", {
    d: "M23.2 4L32.8 13.6H26.4C24.63 13.6 23.2 12.17 23.2 10.4V4Z",
    fill: "#fff",
    fillOpacity: "0.32"
  }), text && /*#__PURE__*/React.createElement("text", {
    x: "20",
    y: "30",
    textAnchor: "middle",
    fontFamily: "Inter, sans-serif",
    fontWeight: "700",
    fontSize: "8",
    letterSpacing: "0.3",
    fill: "#fff"
  }, text));
}
function Folder({
  size = 40,
  className = "",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: size,
    height: size,
    viewBox: "0 0 40 40",
    className: className,
    style: style,
    role: "img",
    "aria-label": "folder"
  }, rest), /*#__PURE__*/React.createElement("path", {
    d: "M4 12.4C4 10.63 5.43 9.2 7.2 9.2H15.6L18.8 12.4H32.8C34.57 12.4 36 13.83 36 15.6V17.2H4V12.4Z",
    fill: "rgb(132,202,255)"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 16.2C4 14.43 5.43 13 7.2 13H32.8C34.57 13 36 14.43 36 16.2V27.8C36 29.57 34.57 31 32.8 31H7.2C5.43 31 4 29.57 4 27.8V16.2Z",
    fill: "rgb(46,144,250)"
  }));
}
Object.assign(__ds_scope, { FileType, __ds_default_components_data_display_FileType_d761t4: FileType });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/FileType.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Progress.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit Progress — a horizontal progress/utilisation bar.
 */
function Progress({
  value = 0,
  max = 100,
  tone = "brand",
  size = "md",
  className = "",
  style,
  ...rest
}) {
  const pct = Math.max(0, Math.min(100, value / max * 100));
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ["ak-progress", size === "sm" && "ak-progress--sm", className].filter(Boolean).join(" "),
    role: "progressbar",
    "aria-valuenow": value,
    "aria-valuemin": 0,
    "aria-valuemax": max,
    style: style
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: ["ak-progress__fill", tone !== "brand" && `ak-progress__fill--${tone}`].filter(Boolean).join(" "),
    style: {
      width: pct + "%"
    }
  }));
}
Object.assign(__ds_scope, { Progress, __ds_default_components_data_display_Progress_akzizf: Progress });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Progress.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Table.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit Table — data grid. `columns`: [{ key, header, align?, render?, width? }].
 * `rows`: array of row objects (each needs an `id`). Optional row selection.
 */
function Table({
  columns = [],
  rows = [],
  compact = false,
  selectable = false,
  selectedIds = [],
  onToggleRow,
  onToggleAll,
  rowKey = "id",
  className = "",
  ...rest
}) {
  const allChecked = selectable && rows.length > 0 && rows.every(r => selectedIds.includes(r[rowKey]));
  const someChecked = selectable && selectedIds.length > 0 && !allChecked;
  return /*#__PURE__*/React.createElement("div", {
    className: "ak-table-wrap"
  }, /*#__PURE__*/React.createElement("table", _extends({
    className: ["ak-table", compact && "ak-table--compact", className].filter(Boolean).join(" ")
  }, rest), /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, selectable && /*#__PURE__*/React.createElement("th", {
    style: {
      width: 44
    }
  }, /*#__PURE__*/React.createElement(Check, {
    checked: allChecked,
    indeterminate: someChecked,
    onChange: () => onToggleAll && onToggleAll(!allChecked)
  })), columns.map(c => /*#__PURE__*/React.createElement("th", {
    key: c.key,
    style: {
      textAlign: c.align || "left",
      width: c.width
    }
  }, c.header)))), /*#__PURE__*/React.createElement("tbody", null, rows.map(r => {
    const sel = selectedIds.includes(r[rowKey]);
    return /*#__PURE__*/React.createElement("tr", {
      key: r[rowKey],
      className: sel ? "is-selected" : ""
    }, selectable && /*#__PURE__*/React.createElement("td", {
      style: {
        width: 44
      }
    }, /*#__PURE__*/React.createElement(Check, {
      checked: sel,
      onChange: () => onToggleRow && onToggleRow(r[rowKey])
    })), columns.map(c => /*#__PURE__*/React.createElement("td", {
      key: c.key,
      style: {
        textAlign: c.align || "left"
      },
      className: c.align === "right" ? "ak-table__num" : undefined
    }, c.render ? c.render(r) : r[c.key])));
  }))));
}
function Check({
  checked,
  indeterminate,
  onChange
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current) ref.current.indeterminate = !!indeterminate;
  }, [indeterminate]);
  return /*#__PURE__*/React.createElement("label", {
    className: "ak-checkbox ak-checkbox--sm"
  }, /*#__PURE__*/React.createElement("input", {
    ref: ref,
    type: "checkbox",
    checked: checked,
    onChange: onChange
  }), /*#__PURE__*/React.createElement("span", {
    className: "ak-checkbox__box"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 12 12",
    fill: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2.5 6.2 5 8.6 9.5 3.6",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))));
}
Object.assign(__ds_scope, { Table, __ds_default_components_data_display_Table_nrrb9q: Table });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Table.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit Tag — a pill label for categories, statuses and metadata.
 * Optional leading dot echoes the tag colour.
 */
function Tag({
  color = "gray",
  size = "md",
  dot = false,
  className = "",
  children,
  ...rest
}) {
  const classes = ["ak-tag", size !== "md" && `ak-tag--${size}`, `ak-tag--${color}`, className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("span", _extends({
    className: classes
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    className: "ak-tag__dot"
  }), children);
}
Object.assign(__ds_scope, { Tag, __ds_default_components_data_display_Tag_1v50dvm: Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Alert.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit Alert — inline banner for status messages (info/success/warning/error).
 */
function Alert({
  tone = "info",
  title,
  icon,
  onDismiss,
  className = "",
  children,
  ...rest
}) {
  const defaultIcon = {
    info: "iconoir-info-circle",
    success: "iconoir-check-circle",
    warning: "iconoir-warning-triangle",
    error: "iconoir-warning-circle"
  }[tone];
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ["ak-alert", `ak-alert--${tone}`, className].filter(Boolean).join(" "),
    role: "alert"
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "ak-alert__ic"
  }, icon ?? /*#__PURE__*/React.createElement("i", {
    className: defaultIcon
  })), /*#__PURE__*/React.createElement("div", {
    className: "ak-alert__body"
  }, title && /*#__PURE__*/React.createElement("span", {
    className: "ak-alert__title"
  }, title), children != null && /*#__PURE__*/React.createElement("span", null, children)), onDismiss && /*#__PURE__*/React.createElement("button", {
    className: "ak-iconbtn ak-iconbtn--sm ak-iconbtn--gray",
    "aria-label": "Dismiss",
    onClick: onDismiss
  }, /*#__PURE__*/React.createElement("i", {
    className: "iconoir-xmark"
  })));
}
Object.assign(__ds_scope, { Alert, __ds_default_components_feedback_Alert_s1ujgm: Alert });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Alert.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Drawer.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit Drawer — a side-peek panel over a dim scrim. Controlled with `open`.
 */
function Drawer({
  open,
  onClose,
  title,
  side = "right",
  footer,
  showClose = true,
  className = "",
  children,
  ...rest
}) {
  if (!open) return null;
  const onOverlay = e => {
    if (e.target === e.currentTarget && onClose) onClose();
  };
  return /*#__PURE__*/React.createElement("div", {
    className: ["ak-drawer-overlay", side === "left" && "ak-drawer-overlay--left"].filter(Boolean).join(" "),
    onMouseDown: onOverlay
  }, /*#__PURE__*/React.createElement("div", _extends({
    className: ["ak-drawer", className].filter(Boolean).join(" "),
    role: "dialog",
    "aria-modal": "true"
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "ak-drawer__header"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ak-drawer__title"
  }, title), showClose && /*#__PURE__*/React.createElement("button", {
    className: "ak-iconbtn ak-iconbtn--md ak-iconbtn--gray",
    "aria-label": "Close",
    onClick: onClose
  }, /*#__PURE__*/React.createElement("i", {
    className: "iconoir-xmark"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "ak-drawer__body"
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    className: "ak-drawer__footer"
  }, footer)));
}
Object.assign(__ds_scope, { Drawer, __ds_default_components_feedback_Drawer_4cl33n: Drawer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Drawer.jsx", error: String((e && e.message) || e) }); }

// components/feedback/EmptyState.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit EmptyState — the standard empty-view pattern: icon, heading (what's
 * missing), body (why / what it's for), and an action (what to do next).
 */
function EmptyState({
  icon,
  tone = "brand",
  title,
  body,
  actions,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ["ak-empty", className].filter(Boolean).join(" ")
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: `ak-empty__ic ak-empty__ic--${tone}`
  }, icon ?? /*#__PURE__*/React.createElement("i", {
    className: "iconoir-inbox"
  })), title && /*#__PURE__*/React.createElement("div", {
    className: "ak-empty__title"
  }, title), body && /*#__PURE__*/React.createElement("div", {
    className: "ak-empty__body"
  }, body), actions && /*#__PURE__*/React.createElement("div", {
    className: "ak-empty__actions"
  }, actions));
}
Object.assign(__ds_scope, { EmptyState, __ds_default_components_feedback_EmptyState_biap9a: EmptyState });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/EmptyState.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Modal.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit Modal — centered dialog over a blurred scrim. Controlled via `open`.
 */
function Modal({
  open,
  onClose,
  title,
  description,
  icon,
  iconTone = "brand",
  size = "sm",
  footer,
  showClose = true,
  className = "",
  children,
  ...rest
}) {
  if (!open) return null;
  const onOverlay = e => {
    if (e.target === e.currentTarget && onClose) onClose();
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "ak-modal-overlay",
    onMouseDown: onOverlay
  }, /*#__PURE__*/React.createElement("div", _extends({
    className: ["ak-modal", size === "md" && "ak-modal--md", className].filter(Boolean).join(" "),
    role: "dialog",
    "aria-modal": "true"
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "ak-modal__header"
  }, icon && /*#__PURE__*/React.createElement("span", {
    className: `ak-modal__icon ak-modal__icon--${iconTone}`
  }, icon), /*#__PURE__*/React.createElement("div", {
    className: "ak-modal__header-text"
  }, title && /*#__PURE__*/React.createElement("span", {
    className: "ak-modal__title"
  }, title), description && /*#__PURE__*/React.createElement("span", {
    className: "ak-modal__desc"
  }, description)), showClose && /*#__PURE__*/React.createElement("button", {
    className: "ak-iconbtn ak-iconbtn--md ak-iconbtn--gray",
    "aria-label": "Close",
    onClick: onClose
  }, /*#__PURE__*/React.createElement("i", {
    className: "iconoir-xmark"
  }))), children != null && /*#__PURE__*/React.createElement("div", {
    className: "ak-modal__body"
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    className: "ak-modal__footer"
  }, footer)));
}
Object.assign(__ds_scope, { Modal, __ds_default_components_feedback_Modal_sadu4b: Modal });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Modal.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit Tooltip — hover/focus label on a dark bubble. Wraps its trigger.
 */
function Tooltip({
  label,
  children,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: ["ak-tooltip", className].filter(Boolean).join(" ")
  }, rest), children, /*#__PURE__*/React.createElement("span", {
    className: "ak-tooltip__bubble",
    role: "tooltip"
  }, label));
}
Object.assign(__ds_scope, { Tooltip, __ds_default_components_feedback_Tooltip_1lex2m1: Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Calendar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const DOW = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/**
 * AccountKit Calendar — a month date picker. Uncontrolled or controlled via
 * `value` (a Date) + `onChange`.
 */
function Calendar({
  value,
  defaultValue,
  onChange,
  className = "",
  ...rest
}) {
  const today = new Date();
  const [internal, setInternal] = React.useState(defaultValue ?? value ?? null);
  const selected = value !== undefined ? value : internal;
  const [view, setView] = React.useState(() => {
    const base = selected || today;
    return {
      y: base.getFullYear(),
      m: base.getMonth()
    };
  });
  const first = new Date(view.y, view.m, 1);
  const startDow = first.getDay();
  const daysInMonth = new Date(view.y, view.m + 1, 0).getDate();
  const prevDays = new Date(view.y, view.m, 0).getDate();
  const cells = [];
  for (let i = 0; i < startDow; i++) cells.push({
    day: prevDays - startDow + 1 + i,
    muted: true
  });
  for (let d = 1; d <= daysInMonth; d++) cells.push({
    day: d,
    muted: false
  });
  while (cells.length % 7 !== 0) cells.push({
    day: cells.length - (startDow + daysInMonth) + 1,
    muted: true
  });
  const isSameDay = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  const pick = day => {
    const date = new Date(view.y, view.m, day);
    setInternal(date);
    onChange && onChange(date);
  };
  const shift = delta => setView(v => {
    const d = new Date(v.y, v.m + delta, 1);
    return {
      y: d.getFullYear(),
      m: d.getMonth()
    };
  });
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ["ak-calendar", className].filter(Boolean).join(" ")
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "ak-calendar__head"
  }, /*#__PURE__*/React.createElement("button", {
    className: "ak-iconbtn ak-iconbtn--sm ak-iconbtn--gray",
    "aria-label": "Previous month",
    onClick: () => shift(-1)
  }, /*#__PURE__*/React.createElement("i", {
    className: "iconoir-nav-arrow-left"
  })), /*#__PURE__*/React.createElement("span", {
    className: "ak-calendar__month"
  }, MONTHS[view.m], " ", view.y), /*#__PURE__*/React.createElement("button", {
    className: "ak-iconbtn ak-iconbtn--sm ak-iconbtn--gray",
    "aria-label": "Next month",
    onClick: () => shift(1)
  }, /*#__PURE__*/React.createElement("i", {
    className: "iconoir-nav-arrow-right"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "ak-calendar__grid"
  }, DOW.map(d => /*#__PURE__*/React.createElement("span", {
    key: d,
    className: "ak-calendar__dow"
  }, d)), cells.map((c, i) => {
    const date = c.muted ? null : new Date(view.y, view.m, c.day);
    const cls = ["ak-calendar__day", c.muted && "ak-calendar__day--muted", !c.muted && isSameDay(date, today) && "ak-calendar__day--today", !c.muted && isSameDay(date, selected) && "ak-calendar__day--selected"].filter(Boolean).join(" ");
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      className: cls,
      disabled: c.muted,
      onClick: () => !c.muted && pick(c.day)
    }, c.day);
  })));
}
Object.assign(__ds_scope, { Calendar, __ds_default_components_forms_Calendar_f609re: Calendar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Calendar.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CheckMark = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 12 12",
  fill: "none",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M2.5 6.2 5 8.6 9.5 3.6",
  stroke: "currentColor",
  strokeWidth: "1.8",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}));

/**
 * AccountKit Checkbox. Controlled or uncontrolled; supports indeterminate.
 */
function Checkbox({
  checked,
  defaultChecked,
  indeterminate = false,
  disabled = false,
  size = "md",
  label,
  onChange,
  className = "",
  ...rest
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);
  const classes = ["ak-checkbox", size !== "md" && `ak-checkbox--${size}`, disabled && "is-disabled", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("label", {
    className: classes
  }, /*#__PURE__*/React.createElement("input", _extends({
    ref: ref,
    type: "checkbox",
    checked: checked,
    defaultChecked: defaultChecked,
    disabled: disabled,
    onChange: onChange
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "ak-checkbox__box"
  }, /*#__PURE__*/React.createElement(CheckMark, null)), label != null && /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Checkbox, __ds_default_components_forms_Checkbox_i1jt6f: Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit Input — text field with optional label, helper/error text, and
 * leading/trailing icons or affixes. Renders the full field block.
 */
function Input({
  label,
  required = false,
  hint,
  error,
  iconLeft,
  iconRight,
  size = "md",
  disabled = false,
  id,
  className = "",
  wrapClassName = "",
  ...rest
}) {
  const autoId = React.useId();
  const inputId = id || autoId;
  const wrapClasses = ["ak-inputwrap", size !== "md" && `ak-inputwrap--${size}`, error && "is-error", disabled && "is-disabled", wrapClassName].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", {
    className: ["ak-field", className].filter(Boolean).join(" ")
  }, label && /*#__PURE__*/React.createElement("label", {
    className: "ak-field__label",
    htmlFor: inputId
  }, label, required && /*#__PURE__*/React.createElement("span", {
    className: "ak-field__req"
  }, "*")), /*#__PURE__*/React.createElement("div", {
    className: wrapClasses
  }, iconLeft && /*#__PURE__*/React.createElement("span", {
    className: "ak-inputwrap__icon"
  }, iconLeft), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    className: "ak-input",
    disabled: disabled
  }, rest)), iconRight && /*#__PURE__*/React.createElement("span", {
    className: "ak-inputwrap__icon"
  }, iconRight)), error ? /*#__PURE__*/React.createElement("span", {
    className: "ak-field__error"
  }, /*#__PURE__*/React.createElement("i", {
    className: "iconoir-warning-circle",
    "aria-hidden": "true"
  }), error) : hint && /*#__PURE__*/React.createElement("span", {
    className: "ak-field__hint"
  }, hint));
}
Object.assign(__ds_scope, { Input, __ds_default_components_forms_Input_jsghkw: Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit Radio button with optional inline label.
 */
function Radio({
  checked,
  defaultChecked,
  disabled = false,
  label,
  name,
  value,
  onChange,
  className = "",
  ...rest
}) {
  const classes = ["ak-radio", disabled && "is-disabled", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("label", {
    className: classes
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "radio",
    name: name,
    value: value,
    checked: checked,
    defaultChecked: defaultChecked,
    disabled: disabled,
    onChange: onChange
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "ak-radio__dot"
  }), label != null && /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Radio, __ds_default_components_forms_Radio_jyiy9r: Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit Select — a styled trigger backed by a native <select> for reliable
 * keyboard + accessibility behaviour. Renders the full field block.
 */
function Select({
  label,
  required = false,
  hint,
  error,
  placeholder = "Select…",
  options = [],
  size = "md",
  disabled = false,
  id,
  value,
  defaultValue,
  onChange,
  className = "",
  children,
  ...rest
}) {
  const autoId = React.useId();
  const selectId = id || autoId;
  const [internal, setInternal] = React.useState(defaultValue ?? "");
  const current = value !== undefined ? value : internal;
  const triggerClasses = ["ak-select", size !== "md" && `ak-inputwrap--${size}`, error && "is-error", disabled && "is-disabled"].filter(Boolean).join(" ");
  const opts = options.map(o => typeof o === "string" ? {
    value: o,
    label: o
  } : o);
  const selectedLabel = opts.find(o => String(o.value) === String(current))?.label;
  return /*#__PURE__*/React.createElement("div", {
    className: ["ak-field", className].filter(Boolean).join(" ")
  }, label && /*#__PURE__*/React.createElement("label", {
    className: "ak-field__label",
    htmlFor: selectId
  }, label, required && /*#__PURE__*/React.createElement("span", {
    className: "ak-field__req"
  }, "*")), /*#__PURE__*/React.createElement("div", {
    className: triggerClasses,
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: ["ak-select__value", !selectedLabel && "is-placeholder"].filter(Boolean).join(" ")
  }, selectedLabel || placeholder), /*#__PURE__*/React.createElement("span", {
    className: "ak-select__caret",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("i", {
    className: "iconoir-nav-arrow-down"
  })), /*#__PURE__*/React.createElement("select", _extends({
    id: selectId,
    disabled: disabled,
    value: current,
    onChange: e => {
      setInternal(e.target.value);
      onChange && onChange(e);
    },
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      opacity: 0,
      cursor: "pointer"
    }
  }, rest), /*#__PURE__*/React.createElement("option", {
    value: "",
    disabled: true,
    hidden: true
  }, placeholder), opts.map(o => /*#__PURE__*/React.createElement("option", {
    key: o.value,
    value: o.value
  }, o.label)), children)), error ? /*#__PURE__*/React.createElement("span", {
    className: "ak-field__error"
  }, /*#__PURE__*/React.createElement("i", {
    className: "iconoir-warning-circle",
    "aria-hidden": "true"
  }), error) : hint && /*#__PURE__*/React.createElement("span", {
    className: "ak-field__hint"
  }, hint));
}
Object.assign(__ds_scope, { Select, __ds_default_components_forms_Select_k3ngq8: Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit Switch (toggle). Track: 40×24, violet when on.
 */
function Switch({
  checked,
  defaultChecked,
  disabled = false,
  size = "md",
  label,
  onChange,
  className = "",
  ...rest
}) {
  const classes = ["ak-switch", size !== "md" && `ak-switch--${size}`, disabled && "is-disabled", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("label", {
    className: classes
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    role: "switch",
    checked: checked,
    defaultChecked: defaultChecked,
    disabled: disabled,
    onChange: onChange
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "ak-switch__track"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ak-switch__knob"
  })), label != null && /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Switch, __ds_default_components_forms_Switch_kgb19e: Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit Textarea — multi-line text field with label / hint / error.
 */
function Textarea({
  label,
  required = false,
  hint,
  error,
  rows = 4,
  disabled = false,
  id,
  className = "",
  ...rest
}) {
  const autoId = React.useId();
  const inputId = id || autoId;
  const wrapClasses = ["ak-inputwrap", "ak-inputwrap--textarea", error && "is-error", disabled && "is-disabled"].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", {
    className: ["ak-field", className].filter(Boolean).join(" ")
  }, label && /*#__PURE__*/React.createElement("label", {
    className: "ak-field__label",
    htmlFor: inputId
  }, label, required && /*#__PURE__*/React.createElement("span", {
    className: "ak-field__req"
  }, "*")), /*#__PURE__*/React.createElement("div", {
    className: wrapClasses
  }, /*#__PURE__*/React.createElement("textarea", _extends({
    id: inputId,
    className: "ak-input",
    rows: rows,
    disabled: disabled
  }, rest))), error ? /*#__PURE__*/React.createElement("span", {
    className: "ak-field__error"
  }, /*#__PURE__*/React.createElement("i", {
    className: "iconoir-warning-circle",
    "aria-hidden": "true"
  }), error) : hint && /*#__PURE__*/React.createElement("span", {
    className: "ak-field__hint"
  }, hint));
}
Object.assign(__ds_scope, { Textarea, __ds_default_components_forms_Textarea_fj26by: Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/layout/AppShell.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit AppShell — the product layout primitive: a fixed sidebar column
 * and a main column with a topbar slot and scrolling content.
 */
function AppShell({
  sidebar,
  topbar,
  collapsed = false,
  className = "",
  style,
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ["ak-shell", collapsed && "ak-shell--collapsed", className].filter(Boolean).join(" "),
    style: style
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "ak-shell__side"
  }, sidebar), /*#__PURE__*/React.createElement("div", {
    className: "ak-shell__main"
  }, topbar && /*#__PURE__*/React.createElement("div", {
    className: "ak-shell__top"
  }, topbar), /*#__PURE__*/React.createElement("div", {
    className: "ak-shell__content"
  }, children)));
}
Object.assign(__ds_scope, { AppShell, __ds_default_components_layout_AppShell_1xlahk0: AppShell });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/AppShell.jsx", error: String((e && e.message) || e) }); }

// components/layout/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit Card — surface container with optional header (title/subtitle +
 * actions) and footer. Compose freely, or pass title/subtitle/actions/footer.
 */
function Card({
  title,
  subtitle,
  actions,
  footer,
  footerAlign = "end",
  variant = "flat",
  interactive = false,
  className = "",
  children,
  ...rest
}) {
  const classes = ["ak-card", `ak-card--${variant}`, interactive && "ak-card--interactive", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", _extends({
    className: classes
  }, rest), (title || actions) && /*#__PURE__*/React.createElement("div", {
    className: "ak-card__header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ak-card__header-text"
  }, title && /*#__PURE__*/React.createElement("span", {
    className: "ak-card__title"
  }, title), subtitle && /*#__PURE__*/React.createElement("span", {
    className: "ak-card__subtitle"
  }, subtitle)), actions), /*#__PURE__*/React.createElement("div", {
    className: "ak-card__body"
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    className: ["ak-card__footer", footerAlign === "end" && "ak-card__footer--end"].filter(Boolean).join(" ")
  }, footer));
}
Object.assign(__ds_scope, { Card, __ds_default_components_layout_Card_v0w2ip: Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Card.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Breadcrumb.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit Breadcrumb — wayfinding trail. `items`: array of { label, href? }.
 * The last item is rendered as the current page.
 */
function Breadcrumb({
  items = [],
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("nav", _extends({
    className: ["ak-breadcrumb", className].filter(Boolean).join(" "),
    "aria-label": "Breadcrumb"
  }, rest), items.map((it, i) => {
    const last = i === items.length - 1;
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: i
    }, last ? /*#__PURE__*/React.createElement("span", {
      className: "ak-breadcrumb__crumb ak-breadcrumb__crumb--current",
      "aria-current": "page"
    }, it.label) : /*#__PURE__*/React.createElement("a", {
      className: "ak-breadcrumb__crumb",
      href: it.href || "#"
    }, it.label), !last && /*#__PURE__*/React.createElement("span", {
      className: "ak-breadcrumb__sep",
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement("i", {
      className: "iconoir-nav-arrow-right"
    })));
  }));
}
Object.assign(__ds_scope, { Breadcrumb, __ds_default_components_navigation_Breadcrumb_1j6vgds: Breadcrumb });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Breadcrumb.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Dropdown.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit Dropdown — a trigger that toggles a popover (usually a Menu).
 * Uncontrolled by default; closes on outside-click and Escape.
 */
function Dropdown({
  trigger,
  children,
  align = "left",
  className = "",
  ...rest
}) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!open) return;
    const onDoc = e => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = e => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const triggerEl = typeof trigger === "function" ? trigger({
    open,
    toggle: () => setOpen(o => !o)
  }) : trigger;
  return /*#__PURE__*/React.createElement("span", _extends({
    className: ["ak-dropdown", className].filter(Boolean).join(" "),
    ref: ref
  }, rest), /*#__PURE__*/React.createElement("span", {
    onClick: () => setOpen(o => !o)
  }, triggerEl), open && /*#__PURE__*/React.createElement("div", {
    className: ["ak-dropdown__pop", align === "right" && "ak-dropdown__pop--right"].filter(Boolean).join(" "),
    onClick: () => setOpen(false)
  }, children));
}
Object.assign(__ds_scope, { Dropdown, __ds_default_components_navigation_Dropdown_110oll2: Dropdown });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Dropdown.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Menu.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit Menu — dropdown surface. Compose with Menu.Item / Menu.Label /
 * Menu.Divider, or pass `items`.
 */
function Menu({
  label,
  items,
  className = "",
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ["ak-menu", className].filter(Boolean).join(" "),
    role: "menu"
  }, rest), label && /*#__PURE__*/React.createElement("div", {
    className: "ak-menu__label"
  }, label), items ? items.map((it, i) => it.divider ? /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "ak-menu__divider"
  }) : /*#__PURE__*/React.createElement(MenuItem, _extends({
    key: i
  }, it))) : children);
}
function MenuItem({
  icon,
  label,
  meta,
  selected,
  destructive,
  disabled,
  onClick,
  ...rest
}) {
  const classes = ["ak-menu__item", selected && "ak-menu__item--selected", destructive && "ak-menu__item--destructive"].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("button", _extends({
    className: classes,
    role: "menuitem",
    "aria-disabled": disabled || undefined,
    onClick: onClick
  }, rest), icon && /*#__PURE__*/React.createElement("span", {
    className: "ak-menu__ic"
  }, icon), /*#__PURE__*/React.createElement("span", null, label), meta && /*#__PURE__*/React.createElement("span", {
    className: "ak-menu__meta"
  }, meta), selected && /*#__PURE__*/React.createElement("span", {
    className: "ak-menu__meta"
  }, /*#__PURE__*/React.createElement("i", {
    className: "iconoir-check"
  })));
}
function MenuLabel({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "ak-menu__label"
  }, children);
}
function MenuDivider() {
  return /*#__PURE__*/React.createElement("div", {
    className: "ak-menu__divider"
  });
}
Menu.Item = MenuItem;
Menu.Label = MenuLabel;
Menu.Divider = MenuDivider;
Object.assign(__ds_scope, { Menu, MenuItem, MenuLabel, MenuDivider, __ds_default_components_navigation_Menu_14b5sha: Menu });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Menu.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit NavBar — a horizontal top navigation bar (light or dark).
 * `items`: [{ id, label, icon? }]. Provide `brand` (logo) and `actions`.
 */
function NavBar({
  brand,
  items = [],
  activeId,
  onNavigate,
  actions,
  dark = false,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("header", _extends({
    className: ["ak-navbar", dark && "ak-navbar--dark", className].filter(Boolean).join(" ")
  }, rest), brand && /*#__PURE__*/React.createElement("div", {
    className: "ak-navbar__brand"
  }, brand), /*#__PURE__*/React.createElement("nav", {
    className: "ak-navbar__links"
  }, items.map(it => /*#__PURE__*/React.createElement("button", {
    key: it.id,
    className: "ak-navbar__link" + (activeId === it.id ? " is-active" : ""),
    onClick: () => onNavigate && onNavigate(it.id)
  }, it.icon, it.label))), /*#__PURE__*/React.createElement("span", {
    className: "ak-navbar__spacer"
  }), actions && /*#__PURE__*/React.createElement("div", {
    className: "ak-navbar__actions"
  }, actions));
}
Object.assign(__ds_scope, { NavBar, __ds_default_components_navigation_NavBar_136s9f: NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit NavItem — a sidebar navigation row with icon, label and optional
 * trailing meta (badge / count).
 */
function NavItem({
  icon,
  label,
  active = false,
  meta,
  as = "button",
  className = "",
  children,
  ...rest
}) {
  const Tag = as;
  const classes = ["ak-navitem", active && "is-active", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: classes,
    "aria-current": active ? "page" : undefined
  }, rest), icon && /*#__PURE__*/React.createElement("span", {
    className: "ak-navitem__ic"
  }, icon), /*#__PURE__*/React.createElement("span", null, label ?? children), meta && /*#__PURE__*/React.createElement("span", {
    className: "ak-navitem__meta"
  }, meta));
}
Object.assign(__ds_scope, { NavItem, __ds_default_components_navigation_NavItem_zxdqgd: NavItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavItem.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Stepper.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit Stepper — horizontal workflow progress. `steps`: [{ label }].
 * `current` = index of the active step; earlier steps render as done.
 */
function Stepper({
  steps = [],
  current = 0,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ["ak-stepper", className].filter(Boolean).join(" ")
  }, rest), steps.map((s, i) => {
    const state = i < current ? "done" : i === current ? "current" : "todo";
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: i
    }, /*#__PURE__*/React.createElement("div", {
      className: "ak-stepper__step ak-stepper__step--" + state
    }, /*#__PURE__*/React.createElement("span", {
      className: "ak-stepper__dot"
    }, i < current ? /*#__PURE__*/React.createElement("i", {
      className: "iconoir-check"
    }) : i + 1), /*#__PURE__*/React.createElement("span", {
      className: "ak-stepper__label"
    }, s.label)), i < steps.length - 1 && /*#__PURE__*/React.createElement("span", {
      className: "ak-stepper__bar" + (i < current ? " ak-stepper__bar--done" : "")
    }));
  }));
}
Object.assign(__ds_scope, { Stepper, __ds_default_components_navigation_Stepper_cn800s: Stepper });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Stepper.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * AccountKit Tabs — underline (default) or segmented. Controlled or uncontrolled.
 * `items`: array of { value, label, icon?, disabled? }.
 */
function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  variant = "underline",
  className = "",
  ...rest
}) {
  const [internal, setInternal] = React.useState(defaultValue ?? items[0]?.value);
  const current = value !== undefined ? value : internal;
  const select = (v, disabled) => {
    if (disabled) return;
    setInternal(v);
    onChange && onChange(v);
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "tablist",
    className: ["ak-tabs", variant === "segmented" && "ak-tabs--segmented", className].filter(Boolean).join(" ")
  }, rest), items.map(it => /*#__PURE__*/React.createElement("button", {
    key: it.value,
    role: "tab",
    "aria-selected": current === it.value,
    disabled: it.disabled,
    className: ["ak-tab", current === it.value && "is-active"].filter(Boolean).join(" "),
    onClick: () => select(it.value, it.disabled)
  }, it.icon && /*#__PURE__*/React.createElement("span", {
    className: "ak-btn__icon",
    style: {
      width: 18,
      height: 18,
      fontSize: 18
    }
  }, it.icon), it.label, it.badge != null && /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 4
    }
  }, it.badge))));
}
Object.assign(__ds_scope, { Tabs, __ds_default_components_navigation_Tabs_14bb2wz: Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/practice-app/screens.jsx
try { (() => {
/* AccountKit practice-management app — screens. */
const AKc = window.AccountKitDesignSystem_680868;
const {
  Card,
  Table,
  Tag,
  Tabs,
  Badge,
  Avatar,
  Button,
  IconButton,
  Alert,
  Select,
  Input,
  FileType
} = AKc;
const PAIcon = window.PAShell.Icon;
const CLIENTS = [{
  id: 1,
  name: "ABC Pty Ltd",
  type: "Company",
  owner: "NO",
  status: "Active",
  tone: "teal",
  fees: "$12,400",
  next: "BAS · 28 Feb"
}, {
  id: 2,
  name: "Reilly Family Trust",
  type: "Trust",
  owner: "TR",
  status: "Overdue",
  tone: "orange",
  fees: "$8,150",
  next: "Tax return · overdue"
}, {
  id: 3,
  name: "Priya Nair",
  type: "Individual",
  owner: "PN",
  status: "Lodged",
  tone: "success",
  fees: "$3,900",
  next: "—"
}, {
  id: 4,
  name: "Corematic Group",
  type: "Company",
  owner: "NO",
  status: "Active",
  tone: "teal",
  fees: "$21,700",
  next: "FBT · 21 May"
}, {
  id: 5,
  name: "Salt & Cedar Cafe",
  type: "Partnership",
  owner: "TR",
  status: "In review",
  tone: "blue",
  fees: "$6,300",
  next: "BAS · 28 Feb"
}, {
  id: 6,
  name: "Meridian Holdings",
  type: "Company",
  owner: "PN",
  status: "Active",
  tone: "teal",
  fees: "$34,200",
  next: "Tax return · 15 Mar"
}];

/* ---------- Dashboard ---------- */
function Dashboard() {
  const stats = [{
    label: "Active clients",
    value: "128",
    delta: "+6",
    icon: "group",
    tone: "brand"
  }, {
    label: "Jobs in progress",
    value: "34",
    delta: "8 due this week",
    icon: "task-list",
    tone: "teal"
  }, {
    label: "Awaiting signature",
    value: "12",
    delta: "4 overdue",
    icon: "edit-pencil",
    tone: "amber"
  }, {
    label: "Fees YTD",
    value: "$486k",
    delta: "+12% YoY",
    icon: "coins",
    tone: "brand"
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "pa-page"
  }, /*#__PURE__*/React.createElement("div", {
    className: "pa-page__head"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    className: "ak-heading"
  }, "Good morning, Nadia"), /*#__PURE__*/React.createElement("p", {
    className: "ak-muted",
    style: {
      margin: "4px 0 0",
      font: "var(--text-body)"
    }
  }, "Here's what's happening across the practice today.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "linear-gray",
    size: "md",
    iconLeft: /*#__PURE__*/React.createElement(PAIcon, {
      n: "download"
    })
  }, "Export"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "md",
    iconLeft: /*#__PURE__*/React.createElement(PAIcon, {
      n: "plus"
    })
  }, "New job"))), /*#__PURE__*/React.createElement("div", {
    className: "pa-stats"
  }, stats.map(s => /*#__PURE__*/React.createElement("div", {
    className: "pa-stat",
    key: s.label
  }, /*#__PURE__*/React.createElement("span", {
    className: "pa-stat__ic pa-stat__ic--" + s.tone
  }, /*#__PURE__*/React.createElement(PAIcon, {
    n: s.icon
  })), /*#__PURE__*/React.createElement("span", {
    className: "pa-stat__label"
  }, s.label), /*#__PURE__*/React.createElement("span", {
    className: "pa-stat__value"
  }, s.value), /*#__PURE__*/React.createElement("span", {
    className: "pa-stat__delta"
  }, s.delta)))), /*#__PURE__*/React.createElement(Alert, {
    tone: "warning",
    title: "2 BAS lodgements are due in 3 days"
  }, "Salt & Cedar Cafe and ABC Pty Ltd are not yet lodged. Review them before 28 February."), /*#__PURE__*/React.createElement("div", {
    className: "pa-cols"
  }, /*#__PURE__*/React.createElement(Card, {
    variant: "flat",
    title: "Jobs needing attention",
    actions: /*#__PURE__*/React.createElement(Button, {
      variant: "text-primary",
      size: "sm"
    }, "View all jobs")
  }, /*#__PURE__*/React.createElement(Table, {
    columns: [{
      key: "name",
      header: "Client",
      render: r => /*#__PURE__*/React.createElement("span", {
        style: {
          fontWeight: 600
        }
      }, r.name)
    }, {
      key: "next",
      header: "Deadline"
    }, {
      key: "status",
      header: "Status",
      render: r => /*#__PURE__*/React.createElement(Tag, {
        color: r.tone,
        dot: true
      }, r.status)
    }],
    rows: CLIENTS.slice(0, 4),
    compact: true
  })), /*#__PURE__*/React.createElement(Card, {
    variant: "flat",
    title: "Recent activity"
  }, /*#__PURE__*/React.createElement("ul", {
    className: "pa-activity"
  }, [{
    who: "TR",
    txt: "Tom lodged the 2025 tax return for Priya Nair",
    t: "12m"
  }, {
    who: "NO",
    txt: "You added Corematic Group as a new client",
    t: "1h"
  }, {
    who: "PN",
    txt: "Priya requested signature on the FBT return",
    t: "3h"
  }, {
    who: "XP",
    txt: "Client list synced from Xero Practice Manager",
    t: "5h",
    sys: true
  }].map((a, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    className: "pa-activity__row"
  }, a.sys ? /*#__PURE__*/React.createElement("span", {
    className: "pa-activity__sys"
  }, /*#__PURE__*/React.createElement(PAIcon, {
    n: "refresh-double"
  })) : /*#__PURE__*/React.createElement(Avatar, {
    size: "xs",
    initials: a.who
  }), /*#__PURE__*/React.createElement("span", {
    className: "pa-activity__txt"
  }, a.txt), /*#__PURE__*/React.createElement("span", {
    className: "pa-activity__t"
  }, a.t)))))));
}

/* ---------- Clients list ---------- */
function Clients({
  onOpenClient
}) {
  const [sel, setSel] = React.useState([]);
  const [tab, setTab] = React.useState("all");
  const toggle = id => setSel(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const toggleAll = next => setSel(next ? CLIENTS.map(c => c.id) : []);
  return /*#__PURE__*/React.createElement("div", {
    className: "pa-page"
  }, /*#__PURE__*/React.createElement("div", {
    className: "pa-page__head"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "ak-heading"
  }, "Clients"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "linear-gray",
    size: "md",
    iconLeft: /*#__PURE__*/React.createElement(PAIcon, {
      n: "import"
    })
  }, "Import from XPM"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "md",
    iconLeft: /*#__PURE__*/React.createElement(PAIcon, {
      n: "plus"
    })
  }, "New client"))), /*#__PURE__*/React.createElement("div", {
    className: "pa-toolbar"
  }, /*#__PURE__*/React.createElement(Tabs, {
    variant: "segmented",
    value: tab,
    onChange: setTab,
    items: [{
      value: "all",
      label: "All"
    }, {
      value: "companies",
      label: "Companies"
    }, {
      value: "trusts",
      label: "Trusts"
    }, {
      value: "individuals",
      label: "Individuals"
    }]
  }), /*#__PURE__*/React.createElement("div", {
    className: "pa-topbar__spacer"
  }), /*#__PURE__*/React.createElement("div", {
    className: "pa-search pa-search--sm"
  }, /*#__PURE__*/React.createElement(PAIcon, {
    n: "search",
    className: "pa-search__ic"
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Search clients\u2026",
    "aria-label": "Search clients"
  })), /*#__PURE__*/React.createElement(Button, {
    variant: "linear-gray",
    size: "md",
    iconLeft: /*#__PURE__*/React.createElement(PAIcon, {
      n: "filter"
    })
  }, "Filter")), sel.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "pa-bulk"
  }, /*#__PURE__*/React.createElement("span", null, sel.length, " selected"), /*#__PURE__*/React.createElement(Button, {
    variant: "text-gray",
    size: "sm",
    iconLeft: /*#__PURE__*/React.createElement(PAIcon, {
      n: "user-plus"
    })
  }, "Assign owner"), /*#__PURE__*/React.createElement(Button, {
    variant: "text-gray",
    size: "sm",
    iconLeft: /*#__PURE__*/React.createElement(PAIcon, {
      n: "mail"
    })
  }, "Email"), /*#__PURE__*/React.createElement(Button, {
    variant: "destructive-text",
    size: "sm",
    iconLeft: /*#__PURE__*/React.createElement(PAIcon, {
      n: "archive"
    })
  }, "Archive")), /*#__PURE__*/React.createElement(Table, {
    selectable: true,
    selectedIds: sel,
    onToggleRow: toggle,
    onToggleAll: toggleAll,
    columns: [{
      key: "name",
      header: "Client",
      render: r => /*#__PURE__*/React.createElement("button", {
        className: "pa-clientcell",
        onClick: () => onOpenClient(r)
      }, /*#__PURE__*/React.createElement(Avatar, {
        size: "sm",
        square: true,
        initials: r.name[0]
      }), /*#__PURE__*/React.createElement("span", {
        style: {
          fontWeight: 600
        }
      }, r.name))
    }, {
      key: "type",
      header: "Type",
      render: r => /*#__PURE__*/React.createElement(Tag, {
        color: "blue"
      }, r.type)
    }, {
      key: "owner",
      header: "Owner",
      render: r => /*#__PURE__*/React.createElement(Avatar, {
        size: "xs",
        initials: r.owner
      })
    }, {
      key: "status",
      header: "Status",
      render: r => /*#__PURE__*/React.createElement(Tag, {
        color: r.tone,
        dot: true
      }, r.status)
    }, {
      key: "next",
      header: "Next deadline"
    }, {
      key: "fees",
      header: "Fees YTD",
      align: "right",
      render: r => /*#__PURE__*/React.createElement("span", {
        style: {
          fontWeight: 600
        }
      }, r.fees)
    }],
    rows: CLIENTS
  }));
}

/* ---------- Client detail ---------- */
function ClientDetail({
  client,
  onBack
}) {
  const [tab, setTab] = React.useState("overview");
  const c = client || CLIENTS[0];
  return /*#__PURE__*/React.createElement("div", {
    className: "pa-page"
  }, /*#__PURE__*/React.createElement("button", {
    className: "pa-back",
    onClick: onBack
  }, /*#__PURE__*/React.createElement(PAIcon, {
    n: "nav-arrow-left"
  }), " Clients"), /*#__PURE__*/React.createElement("div", {
    className: "pa-client-head"
  }, /*#__PURE__*/React.createElement(Avatar, {
    size: "xl",
    square: true,
    initials: c.name[0]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("h1", {
    className: "ak-heading"
  }, c.name), /*#__PURE__*/React.createElement(Tag, {
    color: c.tone,
    dot: true
  }, c.status)), /*#__PURE__*/React.createElement("div", {
    className: "pa-client-meta"
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(PAIcon, {
    n: "building"
  }), " ", c.type), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(PAIcon, {
    n: "user"
  }), " Owner ", c.owner), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(PAIcon, {
    n: "hashtag"
  }), " ABN 12 345 678 901"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "linear-gray",
    size: "md",
    iconLeft: /*#__PURE__*/React.createElement(PAIcon, {
      n: "mail"
    })
  }, "Email"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "md",
    iconLeft: /*#__PURE__*/React.createElement(PAIcon, {
      n: "plus"
    })
  }, "New job"))), /*#__PURE__*/React.createElement(Tabs, {
    value: tab,
    onChange: setTab,
    items: [{
      value: "overview",
      label: "Overview"
    }, {
      value: "jobs",
      label: "Jobs",
      badge: /*#__PURE__*/React.createElement(Badge, {
        color: "teal"
      }, "3")
    }, {
      value: "documents",
      label: "Documents"
    }, {
      value: "billing",
      label: "Billing"
    }]
  }), /*#__PURE__*/React.createElement("div", {
    className: "pa-cols pa-cols--detail"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Card, {
    variant: "flat",
    title: "Open jobs"
  }, /*#__PURE__*/React.createElement(Table, {
    compact: true,
    columns: [{
      key: "job",
      header: "Job"
    }, {
      key: "due",
      header: "Due"
    }, {
      key: "st",
      header: "Status",
      render: r => /*#__PURE__*/React.createElement(Tag, {
        color: r.tone,
        dot: true
      }, r.st)
    }],
    rows: [{
      id: 1,
      job: "2025 Company Tax Return",
      due: "15 Mar 2026",
      st: "In progress",
      tone: "blue"
    }, {
      id: 2,
      job: "Quarterly BAS — Q3",
      due: "28 Feb 2026",
      st: "Awaiting signature",
      tone: "orange"
    }, {
      id: 3,
      job: "FBT Return 2026",
      due: "21 May 2026",
      st: "Not started",
      tone: "gray"
    }]
  })), /*#__PURE__*/React.createElement(Card, {
    variant: "flat",
    title: "Documents"
  }, /*#__PURE__*/React.createElement("div", {
    className: "pa-files"
  }, [["pdf", "2025 Financial Statements.pdf"], ["excel", "Trial Balance FY25.xlsx"], ["doc", "Engagement Letter.docx"], ["folder", "Prior year workpapers"]].map(([t, n]) => /*#__PURE__*/React.createElement("div", {
    className: "pa-file",
    key: n
  }, /*#__PURE__*/React.createElement(FileType, {
    type: t,
    size: 36
  }), /*#__PURE__*/React.createElement("span", null, n)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Card, {
    variant: "flat",
    title: "Key contact"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    size: "md",
    initials: "DM"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600
    }
  }, "Daniel Mercer"), /*#__PURE__*/React.createElement("div", {
    className: "ak-muted",
    style: {
      font: "var(--text-body-sm)"
    }
  }, "Director \xB7 daniel@abc.com.au")))), /*#__PURE__*/React.createElement(Card, {
    variant: "flat",
    title: "Fees YTD"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: "var(--text-display-md)",
      color: "var(--text-primary)"
    }
  }, c.fees), /*#__PURE__*/React.createElement("div", {
    className: "ak-muted",
    style: {
      font: "var(--text-body-sm)"
    }
  }, "Across 6 invoices \xB7 last billed 12 Feb")))));
}
Object.assign(window, {
  PAScreens: {
    Dashboard,
    Clients,
    ClientDetail
  }
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/practice-app/screens.jsx", error: String((e && e.message) || e) }); }

// ui_kits/practice-app/shell.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* AccountKit practice-management app — shell chrome (sidebar + topbar).
   Consumes the design-system components from window.AccountKitDesignSystem_680868. */
const AK = window.AccountKitDesignSystem_680868;
const {
  Avatar,
  Badge,
  IconButton,
  Tag,
  Button,
  Input
} = AK;
function Icon({
  n,
  ...p
}) {
  return /*#__PURE__*/React.createElement("i", _extends({
    className: `iconoir-${n}`
  }, p));
}
const NAV = [{
  id: "dashboard",
  icon: "home-simple",
  label: "Dashboard"
}, {
  id: "clients",
  icon: "group",
  label: "Clients",
  count: 128
}, {
  id: "jobs",
  icon: "task-list",
  label: "Jobs",
  count: 34
}, {
  id: "workflow",
  icon: "kanban-board",
  label: "Workflow"
}, {
  id: "documents",
  icon: "folder",
  label: "Documents"
}, {
  id: "reports",
  icon: "reports",
  label: "Reports"
}];
function Sidebar({
  screen,
  onNavigate
}) {
  return /*#__PURE__*/React.createElement("aside", {
    className: "pa-sidebar"
  }, /*#__PURE__*/React.createElement("button", {
    className: "pa-practice"
  }, /*#__PURE__*/React.createElement("span", {
    className: "pa-practice__mark"
  }, "HW"), /*#__PURE__*/React.createElement("span", {
    className: "pa-practice__text"
  }, /*#__PURE__*/React.createElement("span", {
    className: "pa-practice__name"
  }, "Harbour & Wren"), /*#__PURE__*/React.createElement("span", {
    className: "pa-practice__meta"
  }, "Chartered Accountants")), /*#__PURE__*/React.createElement(Icon, {
    n: "nav-arrow-down",
    className: "pa-practice__caret"
  })), /*#__PURE__*/React.createElement("nav", {
    className: "pa-nav"
  }, NAV.map(it => /*#__PURE__*/React.createElement("button", {
    key: it.id,
    className: "ak-navitem" + (screen === it.id ? " is-active" : ""),
    onClick: () => onNavigate(it.id)
  }, /*#__PURE__*/React.createElement("span", {
    className: "ak-navitem__ic"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: it.icon
  })), /*#__PURE__*/React.createElement("span", null, it.label), it.count != null && /*#__PURE__*/React.createElement("span", {
    className: "ak-navitem__meta"
  }, /*#__PURE__*/React.createElement(Badge, {
    color: "gray"
  }, it.count))))), /*#__PURE__*/React.createElement("div", {
    className: "pa-nav pa-nav--foot"
  }, /*#__PURE__*/React.createElement("button", {
    className: "ak-navitem",
    onClick: () => onNavigate("settings")
  }, /*#__PURE__*/React.createElement("span", {
    className: "ak-navitem__ic"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "settings"
  })), /*#__PURE__*/React.createElement("span", null, "Practice settings")), /*#__PURE__*/React.createElement("button", {
    className: "ak-navitem"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ak-navitem__ic"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "help-circle"
  })), /*#__PURE__*/React.createElement("span", null, "Help & support"))), /*#__PURE__*/React.createElement("button", {
    className: "pa-user"
  }, /*#__PURE__*/React.createElement(Avatar, {
    size: "sm",
    initials: "NO",
    status: "online"
  }), /*#__PURE__*/React.createElement("span", {
    className: "pa-user__text"
  }, /*#__PURE__*/React.createElement("span", {
    className: "pa-user__name"
  }, "Nadia Osei"), /*#__PURE__*/React.createElement("span", {
    className: "pa-user__meta"
  }, "Partner")), /*#__PURE__*/React.createElement(Icon, {
    n: "more-vert",
    className: "pa-practice__caret"
  })));
}
function Topbar({
  crumbs = [],
  onNewClient
}) {
  const AKK = window.AccountKitDesignSystem_680868;
  return /*#__PURE__*/React.createElement("header", {
    className: "pa-topbar"
  }, /*#__PURE__*/React.createElement(AKK.Breadcrumb, {
    items: crumbs
  }), /*#__PURE__*/React.createElement("div", {
    className: "pa-topbar__spacer"
  }), /*#__PURE__*/React.createElement("div", {
    className: "pa-search"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "search",
    className: "pa-search__ic"
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Search clients, jobs, documents\u2026",
    "aria-label": "Search"
  }), /*#__PURE__*/React.createElement("kbd", null, "\u2318K")), /*#__PURE__*/React.createElement(IconButton, {
    "aria-label": "Notifications",
    tone: "gray"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "bell"
  })), /*#__PURE__*/React.createElement(IconButton, {
    "aria-label": "Help",
    tone: "gray"
  }, /*#__PURE__*/React.createElement(Icon, {
    n: "question-mark"
  })), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm",
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      n: "plus"
    }),
    onClick: onNewClient
  }, "New client"));
}
Object.assign(window, {
  PAShell: {
    Sidebar,
    Topbar,
    Icon,
    NAV
  }
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/practice-app/shell.jsx", error: String((e && e.message) || e) }); }

__ds_ns.AccountKitLogoHorizontal = __ds_scope.AccountKitLogoHorizontal;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.ActionItem = __ds_scope.ActionItem;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.AvatarGroup = __ds_scope.AvatarGroup;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.BulkSelect = __ds_scope.BulkSelect;

__ds_ns.BulkAction = __ds_scope.BulkAction;

__ds_ns.DotBadge = __ds_scope.DotBadge;

__ds_ns.FileType = __ds_scope.FileType;

__ds_ns.Progress = __ds_scope.Progress;

__ds_ns.Table = __ds_scope.Table;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Alert = __ds_scope.Alert;

__ds_ns.Drawer = __ds_scope.Drawer;

__ds_ns.EmptyState = __ds_scope.EmptyState;

__ds_ns.Modal = __ds_scope.Modal;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Calendar = __ds_scope.Calendar;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.AppShell = __ds_scope.AppShell;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Breadcrumb = __ds_scope.Breadcrumb;

__ds_ns.Dropdown = __ds_scope.Dropdown;

__ds_ns.Menu = __ds_scope.Menu;

__ds_ns.MenuItem = __ds_scope.MenuItem;

__ds_ns.MenuLabel = __ds_scope.MenuLabel;

__ds_ns.MenuDivider = __ds_scope.MenuDivider;

__ds_ns.NavBar = __ds_scope.NavBar;

__ds_ns.NavItem = __ds_scope.NavItem;

__ds_ns.Stepper = __ds_scope.Stepper;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
