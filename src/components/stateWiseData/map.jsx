import { useEffect, useRef, useState } from "react";
import indiaMap from "../../assets/india.svg?raw";
import "./map.css";
import { STATE_CONTENT, STATE_IMPACT } from "./mapData";

const getCompanyImpact = (stateId) => {
    return STATE_IMPACT[stateId] || {
        funding: "₹0",
        businesses: "0"
    };
};

function getStateFromTarget(target) {
    const path = target?.closest?.("path[id^='IN-']");
    if (!path) return null;

    const id = path.id;
    const state = STATE_CONTENT[id];

    // Do not display made-up or generic scheme data for unmapped areas.
    if (!state) return null;

    return { id, ...state };
}

let cachedMapSvg = "";

function prepareMapSvg() {
    if (cachedMapSvg) return cachedMapSvg;
    if (typeof DOMParser === "undefined") return "";
    const parser = new DOMParser();
    const svgDocument = parser.parseFromString(indiaMap, "image/svg+xml");
    const svg = svgDocument.querySelector("svg");
    if (!svg) return "";

    svg.removeAttribute("width");
    svg.removeAttribute("height");
    svg.setAttribute("viewBox", "0 0 611.86 695.70");
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Interactive map of India");
    cachedMapSvg = svg.outerHTML;
    return cachedMapSvg;
}

function Map() {
    const [hoveredState, setHoveredState] = useState(null);
    const [mapSvg, setMapSvg] = useState("");
    const mapRef = useRef(null);

    useEffect(() => {
        setMapSvg(prepareMapSvg());
    }, []);

    // Only update when the state actually changes (mouse move fires constantly)
    const showState = (state) =>
        setHoveredState((prev) => (prev?.id === state?.id ? prev : state));

    const handleMapMove = (event) => {
        if (!event.target.closest?.(".india-map-svg")) return;

        showState(getStateFromTarget(event.target));
    };

    const handleMapLeave = () => {
        setHoveredState(null);
    };

    const handleTouch = (event) => {
        if (event.target.closest?.(".state-hover-card")) return;
        const state = getStateFromTarget(event.target);
        showState(state);
    };

    const impact = getCompanyImpact(hoveredState?.id);
    return (
        <section className="state-loan-section">
            <div
                ref={mapRef}
                className="india-map-container"
                onMouseMove={handleMapMove}
                onMouseLeave={handleMapLeave}
                onTouchStart={handleTouch}
            >
                <div
                    className="india-map-svg"
                    dangerouslySetInnerHTML={{ __html: mapSvg }}
                />

                {hoveredState && (
                    <div className="state-hover-card">
                        <div className="hover-card-header">
                            <div>
                                <span className="hover-card-eyebrow">
                                    STATE GOVERNMENT SUPPORT
                                </span>
                                <h3>{hoveredState.name}</h3>
                            </div>
                            <span className="hover-card-code">
                                {hoveredState.id}
                            </span>
                        </div>

                        <div className="hover-section-title">
                            <span className="title-dot orange-dot" />
                            STATE-WISE SCHEMES
                            <span className="scheme-count">
                                {hoveredState.schemes.length} SCHEMES
                            </span>
                        </div>

                        <div className="hover-schemes">
                            {hoveredState.schemes.map((scheme, index) => (
                                <div className="hover-scheme" key={scheme.name}>
                                    <span className="scheme-index">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <div className="scheme-content">
                                        <div className="scheme-name-row">
                                            <strong>{scheme.name}</strong>
                                            <span className="scheme-type">
                                                {scheme.type}
                                            </span>
                                        </div>
                                        <p>{scheme.benefit}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {hoveredState.status && (
                            <div className="scheme-status">
                                {hoveredState.status}
                            </div>
                        )}

                        <div className="hover-impact">
                            <div className="hover-section-title">
                                <span className="title-dot green-dot" />
                                ARTHOVISTA CONTRIBUTION
                            </div>

                            <div className="hover-impact-grid">
                                <div className="hover-impact-item">
                                    <span>Funding facilitated</span>
                                    <strong>{impact.funding}</strong>
                                </div>
                                <div className="hover-impact-item">
                                    <span>Businesses assisted</span>
                                    <strong>{impact.businesses}</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
export default Map;