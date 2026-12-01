import { useEffect, useRef, useState } from "react";
import indiaMap from "../../assets/india.svg?raw";
import "./map.css";

// Add state-specific descriptions/loan schemes here keyed by SVG path id (e.g. "IN-MH")
const STATE_CONTENT = {};

const DEFAULT_PARAGRAPH = "State-wise MSME loan schemes, subsidies, and financial advisory details will appear here.";

function getStateFromTarget(target) {
    const path = target?.closest?.("path[id^='IN-']");
    if (!path) return null;

    const id = path.id;
    const name = path.getAttribute("title") || id;
    const custom = STATE_CONTENT[id];

    return {
        id,
        name: custom?.name || name,
        paragraph:
            custom?.paragraph ||
            `Loan schemes and state-level MSME support details for ${name} will appear here.`,
    };
}

function Map() {
    const [mapSvg, setMapSvg] = useState("");
    const [hoveredState, setHoveredState] = useState(null);
    const [selectedState, setSelectedState] = useState(null);
    const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
    const containerRef = useRef(null);

    useEffect(() => {
        const parser = new DOMParser();
        const svgDocument = parser.parseFromString(indiaMap, "image/svg+xml");
        const svg = svgDocument.querySelector("svg");

        if (svg) {
            svg.removeAttribute("width");
            svg.removeAttribute("height");
            svg.setAttribute("viewBox", "0 0 611.86 695.70");
            svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
            setMapSvg(svg.outerHTML);
        }
    }, []);

    const activeState = hoveredState || selectedState;

    // Sync active highlight class on SVG paths for pinned state
    useEffect(() => {
        const root = containerRef.current;
        if (!root) return;

        root.querySelectorAll("path.is-active").forEach((el) => el.classList.remove("is-active"));
        if (selectedState?.id) {
            const activePath = root.querySelector(`path#${CSS.escape(selectedState.id)}`);
            activePath?.classList.add("is-active");
        }
    }, [selectedState, mapSvg]);

    const updateTooltipPosition = (event) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        setTooltipPos({
            x: event.clientX - rect.left,
            y: event.clientY - rect.top,
        });
    };

    const handleMouseMove = (event) => {
        const state = getStateFromTarget(event.target);
        if (!state) {
            if (hoveredState) setHoveredState(null);
            return;
        }

        updateTooltipPosition(event);
        if (hoveredState?.id !== state.id) {
            setHoveredState(state);
        }
    };

    const handleMouseLeave = () => {
        setHoveredState(null);
    };

    const handleStateClick = (event) => {
        const state = getStateFromTarget(event.target);
        if (!state) return;
        setSelectedState((prev) => (prev?.id === state.id ? null : state));
    };

    return (
        <section className="state-loan-section">
            <div className="state-loan-header">
                <span className="state-loan-eyebrow">Pan-India Coverage</span>
                <h2 className="state-loan-title">  State-Wise <span>MSME Support</span> </h2>
                <p className="state-loan-subtitle">Hover over any state or union territory to preview its name and regional scheme details.</p>
            </div>

            <div className="state-loan-map">
                <div ref={containerRef} className="india-map-container" onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave} onClick={handleStateClick}>
                    <div className="india-map-svg" dangerouslySetInnerHTML={{ __html: mapSvg }} />

                    {hoveredState && (
                        <div className="india-map-tooltip"
                            style={{
                                left: `${tooltipPos.x}px`,
                                top: `${tooltipPos.y}px`,
                            }}
                        >
                            {hoveredState.name}
                        </div>
                    )}
                </div>

                <div className="state-loan-info" aria-live="polite">
                    {activeState ? (
                        <div className="state-loan-card">
                            <div className="state-loan-badge">{activeState.id}</div>
                            <h3>{activeState.name}</h3>
                            <p>{activeState.paragraph}</p>
                        </div>
                    ) : (
                        <div className="state-loan-placeholder">
                            <h3>Select or Hover a State</h3>
                            <p>{DEFAULT_PARAGRAPH}</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

export default Map;