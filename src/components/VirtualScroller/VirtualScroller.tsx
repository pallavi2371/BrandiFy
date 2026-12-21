/*************************************************************************
 * ADOBE CONFIDENTIAL
 * ___________________
 *
 *  Copyright 2020 Adobe
 *  All Rights Reserved.
 *
 * NOTICE:  All information contained herein is, and remains
 * the property of Adobe and its suppliers, if any. The intellectual
 * and technical concepts contained herein are proprietary to Adobe
 * and its suppliers and are protected by all applicable intellectual
 * property laws, including trade secret and copyright laws.
 * Dissemination of this information or reproduction of this material
 * is strictly forbidden unless prior written permission is obtained
 * from Adobe.
 **************************************************************************/
import Virtualizer, {
  VirtualizerInputHandles,
} from "@adobe/uxp-optimized/Virtualizer";
import Select from "@torq-native/react-spectrum/Select";
import { Component } from "react";
import "./VirtualScroller.css";

class VirtualScroller extends Component<any, any> {
  items;
  virtualizer: VirtualizerInputHandles | undefined;

  constructor(props: Readonly<any>) {
    super(props);
    if (props.items) {
      this.items = props.items;
    }
    this.state = { index: 0 };

    let length = 800;
    this.items = new Array(length);

    for (let i = 0; i < length; i++) {
      this.items[i] = {
        type: "segment",
        key: this.getKey(i),
        index: i,
        value: Math.random(),
      };
    }
  }

  getKey = (index) => index + "";

  handleChange(i) {
    this.setState({ index: Math.round(i) });
  }

  renderRow = (item) => {
    let renderStyle: any =
      item.index < this.state.index ? { color: "grey" } : { color: "green" };
    if (item.index % 2) {
      renderStyle.height = 40;
    } else {
      renderStyle.height = 80 + 70 * item.value;
      let goSlow = 0;
      while (goSlow++ < 1000) {}
    }
    return (
      <div className="segment">
        <div className="segment-index">{item.index}</div>
        <div>
          <Select
            options={[
              { label: "Chocolate", value: "chocolate" },
              { label: "Vanilla", value: "vanilla" },
              { label: "Strawberry", value: "strawberry" },
            ]}
          />
        </div>
        <div className="segment-body" style={renderStyle}>
          <span>{item.value}</span>
          <span>{item.value}</span>
          <span> {item.value}</span>
          <span> {item.value}</span>
          <span> {item.value}</span>
        </div>
      </div>
    );
  };

  scrollTo(index: number, duration: number) {
    //  use the imperative virtualizer api to scroll to items instead of the property.
    //  the property is for legacy compatibility and should probably be removed from api.
    if (!this.virtualizer) {
      return;
    }
    this.virtualizer?.scrollToItem(this.getKey(index), {
      duration: duration,
      position: 0.5,
    });
  }

  renderAutosizer(activeIndex: number): React.ReactNode {
    return (
      <>
        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {[100, 200, 300, 400, 500, 600, 700, 799].map((i) => {
            return (
              <button
                onClick={(e) => {
                  this.handleChange(i);
                  this.scrollTo(i, 0.5);
                }}
              >
                Smooth scroll {i}
              </button>
            );
          })}

          {[193, 194, 195, 196, 196, 197, 198, 199].map((i) => {
            return (
              <button
                onClick={(e) => {
                  this.handleChange(i);
                  this.scrollTo(i, 0.2);
                }}
              >
                Smooth scroll {i}
              </button>
            );
          })}

          {[100, 200, 300, 400, 500, 600, 700, 799].map((i) => {
            return (
              <button
                onClick={(e) => {
                  this.handleChange(i);
                  this.scrollTo(i, 0);
                }}
              >
                Jump scroll {i}
              </button>
            );
          })}

          {[193, 194, 195, 196, 196, 197, 198, 199].map((i) => {
            return (
              <button
                onClick={(e) => {
                  this.handleChange(i);
                  this.scrollTo(i, 0);
                }}
              >
                Jump scroll {i}
              </button>
            );
          })}
        </div>
        <div className="scrollerParent">
          <Virtualizer
            ref={this.setRef}
            items={this.items}
            itemKey="key"
            itemType="type"
            cacheElements={false}
            style={{ width: "100%", height: "100%" }}
          >
            {(item) => this.renderRow(item)}
          </Virtualizer>
        </div>
      </>
    );
  }

  setRef = (ref) => {
    this.virtualizer = ref;
  };

  render() {
    let index = this.state.index;
    return this.renderAutosizer(index);
  }
}

export default VirtualScroller;
