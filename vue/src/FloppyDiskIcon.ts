import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const FloppyDiskIcon = defineComponent({
  name: 'FloppyDiskIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M8 7H32L40 15V41H8Z', fill: '#264653' }));
      children.push(h('rect', { x: '14', y: '10', width: '20', height: '10', rx: '1', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('rect', { x: '25', y: '12', width: '4', height: '6', rx: '1', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('rect', { x: '13', y: '24', width: '20', height: '15', rx: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M18 30H29', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(3) }));
      const labelled = Boolean(props.title || attrs['aria-label'] || attrs['aria-labelledby'] || attrs.role);
      return h(
        'svg',
        {
          viewBox: '0 0 48 48',
          xmlns: 'http://www.w3.org/2000/svg',
          fill: 'none',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          role: props.title ? 'img' : undefined,
          'aria-hidden': labelled ? undefined : true,
          ...normalizeIconProps({ ...props, ...attrs }),
        },
        children,
      );
    };
  },
});

export default FloppyDiskIcon;
