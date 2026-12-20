import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const DeployIcon = defineComponent({
  name: 'DeployIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '12', y: '26', width: '24', height: '6', rx: '2', fill: '#264653' }));
      children.push(h('rect', { x: '12', y: '34', width: '24', height: '6', rx: '2', fill: '#264653' }));
      children.push(h('path', { d: 'M24 23 V7 M24 7 L18 13 M24 7 L30 13', stroke: '#E76F51', 'stroke-width': sw(3.2), fill: 'none' }));
      children.push(h('circle', { cx: '24', cy: '21', r: '2.6', fill: '#2A9D8F', stroke: 'none' }));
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

export default DeployIcon;
