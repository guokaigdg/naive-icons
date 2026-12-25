import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CowIcon = defineComponent({
  name: 'CowIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M16 14Q10 14 11 7M32 14Q38 14 37 7', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M12 21Q6 20 6 14Q11 12 15 14Q24 6 33 14Q37 12 42 14Q42 20 36 21V29Q36 39 24 39Q12 39 12 29Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M13 20Q13 14 22 13Q24 24 14 27Z', fill: '#264653', stroke: 'none' }));
      children.push(h('circle', { cx: '17', cy: '21', r: '2.2', fill: '#FFFFFF', stroke: 'none' }));
      children.push(h('circle', { cx: '31', cy: '21', r: '2.2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('ellipse', { cx: '24', cy: '33', rx: '13', ry: '8', fill: '#F4A6A4' }));
      children.push(h('circle', { cx: '19', cy: '33', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '29', cy: '33', r: '2', fill: '#2A2A2A', stroke: 'none' }));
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

export default CowIcon;
