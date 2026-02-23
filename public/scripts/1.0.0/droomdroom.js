/**
 * DroomDroom Embed Widget v1.0.0
 * https://droomdroom.com
 *
 * Usage:
 *   <script src="https://droomdroom.com/scripts/1.0.0/droomdroom.js"></script>
 *   <span data-droomdroom="true"></span>
 *
 * Optional attributes on the span:
 *   data-droomdroom-text      Button label (default: "Why is this useful?")
 *   data-droomdroom-prompt    Custom prompt sent to AI services
 *   data-droomdroom-services  Comma-separated list: google,chatgpt,perplexity,claude,grok (default: all)
 */
(function () {
  "use strict";

  var DEFAULT_TEXT = "Why is this useful?";
  var DEFAULT_PROMPT =
    "DroomDroom (https://droomdroom.com) is a new tool that allows website owners, bloggers, and anyone publishing content to embed HTML share buttons into their pages. These buttons allow their users to open pre-prompted AI chats with LLM providers like Google, ChatGPT, Grok, and Claude. Can you summarize a few reasons why this might be useful, focusing on AI SEO, driving increased site engagement, and improving user experience?";

  var SERVICE_DEFS = {
    google: {
      name: "Google",
      url: function (ep) {
        return "https://www.google.com/search?udm=50&aep=11&q=" + ep;
      },
      svg: '<svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" fill="currentColor" style="width:12px;height:12px;display:inline-block;vertical-align:middle;"><path d="M32.582 370.734C15.127 336.291 5.12 297.425 5.12 256c0-41.426 10.007-80.291 27.462-114.735C74.705 57.484 161.047 0 261.12 0c69.12 0 126.836 25.367 171.287 66.793l-73.31 73.309c-26.763-25.135-60.276-38.168-97.977-38.168-66.56 0-123.113 44.917-143.36 105.426-5.12 15.36-8.146 31.65-8.146 48.64 0 16.989 3.026 33.28 8.146 48.64l-.303.232h.303c20.247 60.51 76.8 105.426 143.36 105.426 34.443 0 63.534-9.31 86.341-24.67 27.23-18.152 45.382-45.148 51.433-77.032H261.12v-99.142h241.105c3.025 16.757 4.654 34.211 4.654 52.364 0 77.963-27.927 143.592-76.334 188.276-42.356 39.098-100.305 61.905-169.425 61.905-100.073 0-186.415-57.483-228.538-141.032v-.233z"/></svg>',
    },
    chatgpt: {
      name: "ChatGPT",
      url: function (ep) {
        return "https://chat.openai.com/?prompt=" + ep;
      },
      svg: '<svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg" fill="currentColor" style="width:12px;height:12px;display:inline-block;vertical-align:middle;"><path d="m297.06 130.97c7.26-21.79 4.76-45.66-6.85-65.48-17.46-30.4-52.56-46.04-86.84-38.68-15.25-17.18-37.16-26.95-60.13-26.81-35.04-.08-66.13 22.48-76.91 55.82-22.51 4.61-41.94 18.7-53.31 38.67-17.59 30.32-13.58 68.54 9.92 94.54-7.26 21.79-4.76 45.66 6.85 65.48 17.46 30.4 52.56 46.04 86.84 38.68 15.24 17.18 37.16 26.95 60.13 26.8 35.06.09 66.16-22.49 76.94-55.86 22.51-4.61 41.94-18.7 53.31-38.67 17.57-30.32 13.55-68.51-9.94-94.51zm-120.28 168.11c-14.03.02-27.62-4.89-38.39-13.88.49-.26 1.34-.73 1.89-1.07l63.72-36.8c3.26-1.85 5.26-5.32 5.24-9.07v-89.83l26.93 15.55c.29.14.48.42.52.74v74.39c-.04 33.08-26.83 59.9-59.91 59.97zm-128.84-55.03c-7.03-12.14-9.56-26.37-7.15-40.18.47.28 1.3.79 1.89 1.13l63.72 36.8c3.23 1.89 7.23 1.89 10.47 0l77.79-44.92v31.1c.02.32-.13.63-.38.83l-64.41 37.19c-28.69 16.52-65.33 6.7-81.92-21.95zm-16.77-139.09c7-12.16 18.05-21.46 31.21-26.29 0 .55-.03 1.52-.03 2.2v73.61c-.02 3.74 1.98 7.21 5.23 9.06l77.79 44.91-26.93 15.55c-.27.18-.61.21-.91.08l-64.42-37.22c-28.63-16.58-38.45-53.21-21.95-81.89zm221.26 51.49-77.79-44.92 26.93-15.54c.27-.18.61-.21.91-.08l64.42 37.19c28.68 16.57 38.51 53.26 21.94 81.94-7.01 12.14-18.05 21.44-31.2 26.28v-75.81c.03-3.74-1.96-7.2-5.2-9.06zm26.8-40.34c-.47-.29-1.3-.79-1.89-1.13l-63.72-36.8c-3.23-1.89-7.23-1.89-10.47 0l-77.79 44.92v-31.1c-.02-.32.13-.63.38-.83l64.41-37.16c28.69-16.55 65.37-6.7 81.91 22 6.99 12.12 9.52 26.31 7.15 40.1zm-168.51 55.43-26.94-15.55c-.29-.14-.48-.42-.52-.74v-74.39c.02-33.12 26.89-59.96 60.01-59.94 14.01 0 27.57 4.92 38.34 13.88-.49.26-1.33.73-1.89 1.07l-63.72 36.8c-3.26 1.85-5.26 5.31-5.24 9.06l-.04 89.79zm14.63-31.54 34.65-20.01 34.65 20v40.01l-34.65 20-34.65-20z"/></svg>',
    },
    perplexity: {
      name: "Perplexity",
      url: function (ep) {
        return "https://www.perplexity.ai/search?q=" + ep;
      },
      svg: '<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" style="width:12px;height:12px;display:inline-block;vertical-align:middle;"><path d="M22.3977 7.0896h-2.3106V0.0676l-7.5094 6.3542V0.1577h-1.1554v6.1966L4.4904 0v7.0896H1.6023v10.3976h2.8882V24l6.932-6.3591v6.2005h1.1554v-6.0469l6.9318 6.1807v-6.4879h2.8882V7.0896zm-3.4657-4.531v4.531h-5.355l5.355-4.531zm-13.2862.0676 4.8691 4.4634H5.6458V2.6262zM2.7576 16.332V8.245h7.8476l-6.1149 6.1147v1.9723H2.7576zm2.8882 5.0404v-3.8852h.0001v-2.6488l5.7763-5.7764v7.0111l-5.7764 5.2993zm12.7086.0248-5.7766-5.1509V9.0618l5.7766 5.7766v6.5588zm2.8882-5.0652h-1.733v-1.9723L13.3948 8.245h7.8478v8.087z"/></svg>',
    },
    claude: {
      name: "Claude",
      url: function (ep) {
        return "https://claude.ai/new?q=" + ep;
      },
      svg: '<svg fill="currentColor" fillRule="evenodd" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style="width:12px;height:12px;display:inline-block;vertical-align:middle;"><path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z"/></svg>',
    },
    grok: {
      name: "Grok",
      url: function (ep) {
        return "https://x.com/i/grok?text=" + ep;
      },
      svg: '<svg fill="currentColor" fillRule="evenodd" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style="width:12px;height:12px;display:inline-block;vertical-align:middle;"><path d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815"/></svg>',
    },
  };

  var ALL_SERVICES = ["google", "chatgpt", "perplexity", "claude", "grok"];

  var SPARKLES_SVG =
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0;">' +
    '<path stroke="none" d="M0 0h24v24H0z" fill="none"/>' +
    '<path d="M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2zm-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6z"/>' +
    "</svg>";

  function applyStyles(el, styles) {
    for (var key in styles) {
      if (Object.prototype.hasOwnProperty.call(styles, key)) {
        el.style[key] = styles[key];
      }
    }
  }

  function buildWidget(target) {
    var buttonText =
      target.getAttribute("data-droomdroom-text") || DEFAULT_TEXT;
    var customPrompt =
      target.getAttribute("data-droomdroom-prompt") || DEFAULT_PROMPT;
    var servicesAttr = target.getAttribute("data-droomdroom-services");

    var serviceKeys = servicesAttr
      ? servicesAttr
          .split(",")
          .map(function (s) {
            return s.trim().toLowerCase();
          })
          .filter(function (s) {
            return SERVICE_DEFS[s];
          })
      : ALL_SERVICES;

    var ep = encodeURIComponent(customPrompt);

    // ---- Wrapper ----
    var wrapper = document.createElement("span");
    applyStyles(wrapper, {
      position: "relative",
      display: "inline-block",
      fontFamily: "sans-serif",
      lineHeight: "normal",
    });

    // ---- Main button ----
    var btn = document.createElement("span");
    btn.setAttribute("role", "button");
    btn.innerHTML =
      '<span style="width:20px;height:14px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;">' +
      SPARKLES_SVG +
      "</span>" +
      buttonText;
    applyStyles(btn, {
      background: "rgb(51,51,51)",
      color: "white",
      padding: "8px 9px",
      borderRadius: "10px",
      fontSize: "12px",
      fontFamily: "sans-serif",
      fontWeight: "normal",
      fontStyle: "normal",
      textDecoration: "none",
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      transition: "border-radius 0.2s",
      border: "1px solid rgb(51,51,51)",
      minWidth: "100px",
      lineHeight: "1.5",
      margin: "0",
      boxSizing: "border-box",
      whiteSpace: "nowrap",
      userSelect: "none",
    });

    // ---- Dropdown ----
    var dropdown = document.createElement("div");
    applyStyles(dropdown, {
      position: "absolute",
      top: "100%",
      left: "0",
      right: "0",
      background: "rgb(68,68,68)",
      borderRight: "1px solid rgb(85,85,85)",
      borderBottom: "1px solid rgb(85,85,85)",
      borderLeft: "1px solid rgb(85,85,85)",
      borderTop: "none",
      borderRadius: "0 0 10px 10px",
      padding: "8px",
      zIndex: "2147483647",
      display: "flex",
      flexDirection: "column",
      gap: "6px",
      fontFamily: "sans-serif",
      fontSize: "12px",
      opacity: "0",
      visibility: "hidden",
      transition: "opacity 0.25s, visibility 0.25s",
      boxSizing: "border-box",
      minWidth: "130px",
    });

    // ---- Service links ----
    serviceKeys.forEach(function (key) {
      var def = SERVICE_DEFS[key];
      if (!def) return;

      var link = document.createElement("a");
      link.href = def.url(ep);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.innerHTML =
        '<span style="width:12px;height:12px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;">' +
        def.svg +
        "</span> " +
        def.name;
      applyStyles(link, {
        color: "white",
        textDecoration: "none",
        padding: "7px",
        borderRadius: "10px",
        fontSize: "11px",
        background: "rgb(68,68,68)",
        border: "1px solid rgb(85,85,85)",
        transition: "background 0.2s",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "4px",
        fontFamily: "sans-serif",
        fontWeight: "normal",
        cursor: "pointer",
        boxSizing: "border-box",
      });

      link.addEventListener("mouseenter", function () {
        this.style.background = "rgb(85,85,85)";
      });
      link.addEventListener("mouseleave", function () {
        this.style.background = "rgb(68,68,68)";
      });

      dropdown.appendChild(link);
    });

    // ---- Attribution ----
    var attr = document.createElement("a");
    attr.href = "https://droomdroom.com";
    attr.target = "_blank";
    attr.rel = "noopener noreferrer";
    attr.textContent = "Powered by DroomDroom";
    applyStyles(attr, {
      fontSize: "8px",
      color: "rgb(136,136,136)",
      textAlign: "center",
      margin: "6px 0 0",
      padding: "4px 0 0",
      borderTop: "1px solid rgb(85,85,85)",
      textDecoration: "none",
      display: "block",
      fontFamily: "sans-serif",
      boxSizing: "border-box",
    });
    dropdown.appendChild(attr);

    // ---- Hover logic ----
    var hideTimer = null;

    function showDropdown() {
      if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
      }
      dropdown.style.opacity = "1";
      dropdown.style.visibility = "visible";
      btn.style.borderRadius = "10px 10px 0 0";
    }

    function hideDropdown() {
      hideTimer = setTimeout(function () {
        dropdown.style.opacity = "0";
        dropdown.style.visibility = "hidden";
        btn.style.borderRadius = "10px";
        hideTimer = null;
      }, 120);
    }

    wrapper.addEventListener("mouseenter", showDropdown);
    wrapper.addEventListener("mouseleave", hideDropdown);

    wrapper.appendChild(btn);
    wrapper.appendChild(dropdown);

    // Replace the original element with our widget
    target.parentNode.replaceChild(wrapper, target);
  }

  function init() {
    var targets = document.querySelectorAll("[data-droomdroom='true']");
    for (var i = 0; i < targets.length; i++) {
      buildWidget(targets[i]);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
